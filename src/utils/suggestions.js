// Suggestions for the record form, based on the achievements that a record in
// a given category would count toward.

import { getCategoryPath, getSubtreeIds } from './categoryTree.js'
import { relatedCollectionIds } from '@/constants/categoryGroups.js'
import { hasMinimum, normalizeTag } from './achievementEvaluator.js'

const VALUE_CONDITIONS = ['cumulative', 'single', 'daily_cumulative', 'period_cumulative', 'cross_category_cumulative']
const THRESHOLD_CONDITIONS = ['count', 'days', 'streak']

function parts(condition) {
  return condition?.type === 'composite' ? condition.conditions || [] : [condition]
}

function lineageOf(categoryId, categories) {
  return new Set(getCategoryPath(categoryId, categories).map(c => c.id))
}

/** Units a condition measures values in, e.g. ['km'] (composites included). */
export function conditionUnits(condition) {
  const units = []
  for (const part of parts(condition)) {
    if (!part?.unit) continue
    if (VALUE_CONDITIONS.includes(part.type) || (THRESHOLD_CONDITIONS.includes(part.type) && hasMinimum(part))) {
      units.push(part.unit)
    }
  }
  return units
}

/**
 * Achievements a record in `categoryId` counts toward: those whose category is
 * the record's category or one of its ancestors (or none), plus those that add
 * up this category as a source. Secret ones are left out unless `includeHidden`.
 */
export function achievementsCovering(categoryId, achievements, categories, { includeHidden = false } = {}) {
  if (!categoryId) return []
  const lineage = lineageOf(categoryId, categories)
  const feeds = part => part?.type === 'cross_category_cumulative' && (part.sources || []).some(s => lineage.has(s.categoryId))
  return achievements.filter(a => {
    if (!includeHidden && a.isHidden && !a.isEarned) return false
    if (a.condition?.type === 'cross_category_cumulative') return feeds(a.condition)
    return a.categoryId == null || lineage.has(a.categoryId) || parts(a.condition).some(feeds)
  })
}

/**
 * Tags that move an achievement forward, then tags used before in this category.
 * @returns {{ tag: string, fromAchievement: boolean }[]}
 */
export function suggestTags({ categoryId, achievements, categories, records, exclude = [] }) {
  const seen = new Set(exclude.map(normalizeTag))
  const out = []
  const add = (tag, fromAchievement) => {
    const key = normalizeTag(tag)
    if (!key || seen.has(key)) return
    seen.add(key)
    out.push({ tag, fromAchievement })
  }

  for (const a of achievementsCovering(categoryId, achievements, categories)) {
    for (const part of parts(a.condition)) {
      if (part.type === 'tag_match' || part.type === 'tag_count') add(part.tag, true)
      if (part.type === 'tag_set_complete') {
        const done = new Set(a.completedTags || [])
        for (const tag of part.tags || []) if (!done.has(tag)) add(tag, true)
      }
    }
  }

  const counts = new Map()
  for (const r of records) {
    if (r.categoryId !== categoryId) continue
    for (const tag of r.tags || []) counts.set(tag, (counts.get(tag) || 0) + 1)
  }
  ;[...counts.entries()].sort((a, b) => b[1] - a[1]).forEach(([tag]) => add(tag, false))

  return out
}

/**
 * Units the relevant achievements are measured in, most used first, e.g. ['km'].
 * The first one is what a new record in this category is filled in with.
 */
export function achievementUnits(categoryId, achievements, categories) {
  const counts = new Map()
  for (const a of achievementsCovering(categoryId, achievements, categories)) {
    for (const unit of new Set(conditionUnits(a.condition))) counts.set(unit, (counts.get(unit) || 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([unit]) => unit)
}

/** Units used before in this category, most frequent first. */
export function recentUnits(categoryId, records) {
  const counts = new Map()
  for (const r of records) {
    if (r.categoryId === categoryId && r.unit) counts.set(r.unit, (counts.get(r.unit) || 0) + 1)
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([unit]) => unit)
}

/** Words of two or more letters in a text, for loose matching ('병장 만기전역' → ['병장', '만기전역']). */
function words(text) {
  return String(text ?? '').toLowerCase().split(/[^0-9a-z가-힣]+/).filter(w => w.length >= 2)
}

/**
 * Unearned manual (직접 체크) achievements in a category and its subcategories,
 * then those of the collection categories related to it (a 여행 record also
 * offers 여행·모험; constants/categoryGroups.js).
 */
export function manualPool({ categoryId, achievements, categories }) {
  if (!categoryId) return []
  const own = getSubtreeIds(categoryId, categories)
  const related = new Set()
  for (const id of relatedCollectionIds(categoryId, categories)) {
    for (const sub of getSubtreeIds(id, categories)) if (!own.has(sub)) related.add(sub)
  }
  const open = a => a.condition?.type === 'manual' && !a.isEarned
  return [
    ...achievements.filter(a => open(a) && own.has(a.categoryId)),
    ...achievements.filter(a => open(a) && related.has(a.categoryId)),
  ]
}

/**
 * Manual (직접 체크) achievements a record could check off, best match first.
 * Looks at unearned manual achievements in the record's category, its
 * subcategories and related collection categories (own ones first on a tie); when `query` is given, only those whose title or description
 * contains it. Without a query they're ranked by how many words of the memo and
 * tags appear in the title or description ('전역' → 전역: 엔딩 크레딧).
 * `achievements` are the evaluated ones (with `isEarned`).
 */
export function manualCandidates({ categoryId, memo = '', tags = [], query = '', achievements, categories, limit = 5 }) {
  const pool = manualPool({ categoryId, achievements, categories })
  const q = query.trim().toLowerCase()
  if (q) {
    return pool.filter(a => `${a.title} ${a.description}`.toLowerCase().includes(q)).slice(0, limit)
  }
  const keys = [...new Set([...words(memo), ...tags.flatMap(t => words(normalizeTag(t)))])]
  if (keys.length === 0) return []
  const written = keys.join(' ')
  return pool
    .map(a => {
      const text = `${a.title} ${a.description}`.toLowerCase()
      // Both ways: '전역' in the memo finds 전역: 엔딩 크레딧, and so does '만기전역'.
      const score = keys.filter(k => text.includes(k)).length + words(a.title).filter(w => written.includes(w)).length
      return { a, score }
    })
    .filter(x => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map(x => x.a)
}
