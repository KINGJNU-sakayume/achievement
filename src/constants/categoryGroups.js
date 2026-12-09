// Two kinds of top-level category.
//
// 기록하는 분야 (habit): things you log again and again — 러닝 5km, 독서 30분.
//   Their achievements count records.
// 인생 도감 (collection): things that happen once or a few times in a life —
//   전역, 첫 해외여행, 지갑 분실. Most of their achievements are checked off by hand.
//
// Some habit areas and some collection subcategories are about the same part of
// life (여행 ↔ 여행·모험). They are not merged or moved: a category's place is
// also where its records and the user's own achievements live, and moving it
// would change every path the user knows. Instead lists show the two kinds
// under their own headings, and RELATED_COLLECTIONS lets a record in a habit
// area suggest the hand-checked achievements of the matching collection.
// A category the user creates at the top level is a habit area.

import { getCategoryPath } from '@/utils/categoryTree.js'

export const COLLECTION_ROOT_IDS = [
  'cat-life-milestones', 'cat-experience-points', 'cat-chaos-events', 'cat-legendary-life',
]
const COLLECTION_ROOTS = new Set(COLLECTION_ROOT_IDS)

export const ROOT_GROUPS = [
  { id: 'habit', label: '기록하는 분야', hint: '기록이 쌓이면 저절로 달성돼요' },
  { id: 'collection', label: '인생 도감', hint: '겪은 일을 직접 체크해요' },
]

/** 'collection' for the four life-collection roots, otherwise 'habit'. */
export function rootGroupOf(rootId) {
  return COLLECTION_ROOTS.has(rootId) ? 'collection' : 'habit'
}

/**
 * Splits items that belong to a root category into the two groups, keeping
 * their order. `rootIdOf(item)` names the item's root; an item without one
 * (null) goes with the habit group. Groups with no items are left out.
 * @returns {{ id: string, label: string, hint: string, items: any[] }[]}
 */
export function groupByRoot(items, rootIdOf = item => item.id) {
  return ROOT_GROUPS
    .map(g => ({ ...g, items: items.filter(item => rootGroupOf(rootIdOf(item)) === g.id) }))
    .filter(g => g.items.length > 0)
}

/** Habit area → the collection subcategories about the same part of life. */
export const RELATED_COLLECTIONS = {
  'cat-travel': ['cat-travel-experiences'],
  'cat-culture': ['cat-culture-experiences'],
  'cat-nutrition': ['cat-food-experiences'],
  'cat-finance': ['cat-money-milestones'],
  'cat-career': ['cat-career-milestones'],
  'cat-learning': ['cat-education-milestones'],
  'cat-relationships': ['cat-relationship-milestones', 'cat-family-milestones', 'cat-social-experiences'],
  'cat-tech': ['cat-digital-experiences'],
  'cat-social': ['cat-civic-experiences'],
  'cat-home': ['cat-home-milestones'],
  'cat-creative': ['cat-hobby-experiences'],
}

/**
 * Collection categories related to a category or any of its ancestors
 * (a record in 해외 → 여행·모험), limited to ones that still exist.
 */
export function relatedCollectionIds(categoryId, categories) {
  if (!categoryId) return []
  const exists = new Set(categories.map(c => c.id))
  const ids = getCategoryPath(categoryId, categories).flatMap(c => RELATED_COLLECTIONS[c.id] ?? [])
  return [...new Set(ids)].filter(id => exists.has(id))
}
