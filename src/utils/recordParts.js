// A record can hold a whole workout: the session itself (its category, main value and extra
// metrics) plus exercise rows (`entries`), each with its own category and metrics.
//
//   { categoryId: 'cat-fitness', value: 57, unit: '분', tags: ['하체'],
//     metrics: [{ value: 216, unit: 'kcal' }],
//     entries: [
//       { categoryId: 'cat-squat', label: '고블릿', tags: ['덤벨'],
//         metrics: [{ value: 10, unit: 'kg' }, { value: 10, unit: '회', sets: 3 }] },
//       { categoryId: 'cat-plank', metrics: [{ value: 40, unit: '초', sets: 2 }] } ] }
//
// For achievements a record is a set of parts (the session, then each row). A record counts
// for a category when any part is in it — once, however many rows are — so count, days and
// streak goals see one workout. Values come from the parts in that category:
// - a total (cumulative, daily and period totals, '하루 만 보 이상') takes the session's own
//   metrics when the session is in the category, else adds up the rows — the session total
//   already includes them;
// - a best (single, '60kg 이상 기록', best-of in 3대) is the largest single metric.
// `sets` repeats a metric: 10 회 × 3 sets is 30 toward a total, and 10 toward a best.

import { convertValue } from './units.js'

const round = n => Math.round(n * 1e6) / 1e6

/** The record's own metrics: its main value (which may have no unit), then the extras. */
export function ownMetrics(record) {
  const out = []
  const value = record.value === '' || record.value == null ? null : Number(record.value)
  if (Number.isFinite(value)) out.push({ value, unit: record.unit ?? null, sets: record.sets ?? null })
  for (const m of record.metrics || []) out.push(m)
  return out
}

/** Session first, then each row: [{ categoryId, metrics, tags, own }]. */
export function recordParts(record) {
  const parts = [{ categoryId: record.categoryId ?? null, metrics: ownMetrics(record), tags: record.tags || [], own: true }]
  for (const e of record.entries || []) {
    parts.push({ categoryId: e.categoryId ?? null, metrics: e.metrics || [], tags: e.tags || [], label: e.label ?? null, own: false })
  }
  return parts
}

/** Every category the record touches (session and rows), without repeats. */
export function recordCategoryIds(record) {
  const ids = [record.categoryId ?? null]
  for (const e of record.entries || []) if (!ids.includes(e.categoryId ?? null)) ids.push(e.categoryId ?? null)
  return ids
}

/** True when the record or one of its rows is in the set of category ids. */
export function recordInScope(record, scope) {
  if (scope.has(record.categoryId)) return true
  return (record.entries || []).some(e => scope.has(e.categoryId))
}

/** A metric in `unit`, or null. A metric with no unit is read as `unit` (only a main value can lack one). */
function metricIn(metric, unit) {
  const value = Number(metric.value)
  if (!Number.isFinite(value) || value < 0) return null
  const converted = convertValue(value, metric.unit, unit)
  return converted == null ? null : round(converted)
}

const times = metric => (Number.isInteger(metric.sets) && metric.sets > 1 ? metric.sets : 1)

/** Sum of the parts' metrics in `unit` (sets multiplied), or null when none converts. */
function partTotal(part, unit) {
  let sum = null
  for (const m of part.metrics) {
    const v = metricIn(m, unit)
    if (v != null) sum = (sum ?? 0) + v * times(m)
  }
  return sum == null ? null : round(sum)
}

/**
 * The record's total in `unit` over the given parts: the session's own value when it is among
 * them and converts, else the rows added up. Null when nothing converts.
 */
export function partsTotal(parts, unit) {
  const own = parts.find(p => p.own)
  const ownTotal = own ? partTotal(own, unit) : null
  if (ownTotal != null) return ownTotal
  let sum = null
  for (const p of parts) {
    if (p.own) continue
    const v = partTotal(p, unit)
    if (v != null) sum = (sum ?? 0) + v
  }
  return sum == null ? null : round(sum)
}

/** The largest single metric in `unit` over the given parts (one set), or null. */
export function partsBest(parts, unit) {
  let best = null
  for (const p of parts) {
    for (const m of p.metrics) {
      const v = metricIn(m, unit)
      if (v != null && (best == null || v > best)) best = v
    }
  }
  return best
}

/** Tags of the given parts, session tags first, without repeats. */
export function partsTags(parts) {
  const out = []
  for (const p of parts) for (const t of p.tags) if (!out.includes(t)) out.push(t)
  return out
}
