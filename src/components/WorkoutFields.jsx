import React, { useMemo } from 'react'
import CategoryPicker from './CategoryPicker.jsx'
import { useApp } from '@/context/AppContext.jsx'
import { getDescendantIds } from '@/utils/categoryTree.js'
import { achievementUnits } from '@/utils/suggestions.js'
import { parseValueInput } from '@/utils/units.js'
import { PlusIcon, XIcon } from './Icons.jsx'

// Form parts of a workout record (utils/recordParts.js): sets of the main value, extra
// metrics, and exercise rows. Values stay strings while typing; workoutInput() parses them.

const COMMON_UNITS = ['kg', '회', '개', 'km', 'm', '분', '초', '시간', 'bpm', 'kcal', 'spm']
const MAX_LEAF_CHIPS = 16

let keySeq = 0
const nextKey = () => `w${++keySeq}`

export const emptyMetric = (unit = '') => ({ key: nextKey(), value: '', unit, sets: '' })

const metricToForm = m => ({ key: nextKey(), value: String(m.value), unit: m.unit ?? '', sets: m.sets ? String(m.sets) : '' })

/** Form rows for a record's extra metrics and exercise rows (an empty list when it has none). */
export function workoutToForm(record) {
  return {
    sets: record?.sets ? String(record.sets) : '',
    metrics: (record?.metrics || []).map(metricToForm),
    entries: (record?.entries || []).map(e => ({
      key: nextKey(),
      categoryId: e.categoryId ?? null,
      label: e.label ?? '',
      tags: [...(e.tags || [])],
      metrics: (e.metrics?.length ? e.metrics : [{ value: '', unit: '' }]).map(m => (m.value === '' ? emptyMetric() : metricToForm(m))),
    })),
  }
}

/**
 * A separate record as an exercise row of a session (the 'merge same-day records' button):
 * its category, value, sets and extra metrics; tags the session doesn't already have (also
 * shown as its variation).
 * A value without a unit takes the unit that category's achievements use.
 */
export function recordToEntryForm(record, sessionTags, fallbackUnit) {
  const metrics = []
  if (record.value != null) {
    const unit = record.unit || fallbackUnit || ''
    metrics.push({ key: nextKey(), value: String(record.value), unit, sets: record.sets ? String(record.sets) : '' })
  }
  for (const m of record.metrics || []) metrics.push(metricToForm(m))
  const tags = (record.tags || []).filter(t => !sessionTags.includes(t))
  return {
    key: nextKey(),
    categoryId: record.categoryId,
    label: tags.join(' ').slice(0, 40), // 고블릿 덤벨: the rest of its tags describe the variation
    tags,
    metrics: metrics.length ? metrics : [emptyMetric(fallbackUnit || '')],
  }
}

const filled = m => String(m.value).trim() !== ''

/** One typed metric as saved: { value, unit, sets? }. '10kg' moves its unit over; returns null when blank. */
function parseMetric(m) {
  if (!filled(m)) return null
  const parsed = parseValueInput(m.value)
  return { value: parsed.value, unit: (m.unit.trim() || parsed.unit || '').trim(), sets: m.sets.trim(), error: parsed.error }
}

/** What the form saves for the workout parts (appState.recordFromInput normalises the rest). */
export function workoutInput(form) {
  const metrics = list => list.map(parseMetric).filter(m => m && !m.error).map(({ value, unit, sets }) => ({ value, unit, sets }))
  return {
    sets: form.sets.trim(),
    metrics: metrics(form.metrics),
    entries: form.entries.map(e => ({ categoryId: e.categoryId, label: e.label, tags: e.tags, metrics: metrics(e.metrics) })),
  }
}

/** The first problem with the workout parts, as a sentence, or null. */
export function workoutError(form) {
  const badSets = s => s.trim() !== '' && !/^\d{1,3}$/.test(s.trim())
  if (badSets(form.sets)) return '세트는 1~999 사이 정수로 적어 주세요.'
  const all = [...form.metrics, ...form.entries.flatMap(e => e.metrics)]
  for (const m of all) {
    const p = parseMetric(m)
    if (!p) continue
    if (p.error) return `'${m.value}'는 숫자가 아니에요. 수치는 숫자로 적어 주세요.`
    if (p.value < 0) return '수치는 0 이상이어야 해요.'
    if (!p.unit) return `수치 ${m.value}의 단위를 적어 주세요. 보조 수치와 종목 수치는 단위가 있어야 업적에 쓰여요.`
    if (badSets(m.sets)) return '세트는 1~999 사이 정수로 적어 주세요.'
  }
  if (form.entries.some(e => !e.categoryId && e.metrics.some(filled))) return '종목의 카테고리를 골라 주세요.'
  return null
}

function MetricRow({ metric, onChange, onRemove, listId, label }) {
  const set = patch => onChange({ ...metric, ...patch })
  return (
    <div className="flex items-center gap-1.5">
      <input
        type="text"
        inputMode="decimal"
        className="input h-9 tabular min-w-0 flex-1"
        value={metric.value}
        onChange={e => set({ value: e.target.value })}
        onBlur={() => {
          const parsed = parseValueInput(metric.value)
          if (!parsed.error && parsed.unit && !metric.unit.trim()) set({ value: String(parsed.value), unit: parsed.unit })
        }}
        placeholder="값"
        aria-label={`${label} 값`}
        autoComplete="off"
      />
      <input
        type="text"
        className="input h-9 w-20 flex-shrink-0"
        value={metric.unit}
        onChange={e => set({ unit: e.target.value })}
        placeholder="단위"
        list={listId}
        aria-label={`${label} 단위`}
        autoComplete="off"
      />
      <span className="text-sm text-ink-3" aria-hidden="true">×</span>
      <input
        type="text"
        inputMode="numeric"
        className="input h-9 w-14 flex-shrink-0 tabular px-2 text-center"
        value={metric.sets}
        onChange={e => set({ sets: e.target.value })}
        placeholder="세트"
        aria-label={`${label} 세트 수`}
        autoComplete="off"
      />
      <button type="button" className="icon-btn w-8 h-8 flex-shrink-0" onClick={onRemove} aria-label={`${label} 빼기`}>
        <XIcon size={14} />
      </button>
    </div>
  )
}

/** Extra metrics of the record itself: 40 분 and 190 bpm next to 4.5 km. */
export function ExtraMetrics({ metrics, onChange, unitOptions, uid }) {
  const listId = `${uid}-metric-units`
  const options = [...new Set([...unitOptions, ...COMMON_UNITS])]
  return (
    <div className="mt-2 space-y-1.5">
      {metrics.map((m, i) => (
        <MetricRow
          key={m.key}
          metric={m}
          label={`보조 수치 ${i + 1}`}
          listId={listId}
          onChange={next => onChange(metrics.map(x => (x.key === m.key ? next : x)))}
          onRemove={() => onChange(metrics.filter(x => x.key !== m.key))}
        />
      ))}
      <button type="button" className="chip h-7 px-2.5" onClick={() => onChange([...metrics, emptyMetric()])}>
        <PlusIcon size={12} /> 수치 더하기
      </button>
      <datalist id={listId}>{options.map(u => <option key={u} value={u} />)}</datalist>
    </div>
  )
}

/**
 * Exercise rows of a session: each with its own category (스쿼트), a variation (고블릿 덤벨)
 * and metrics (10 kg, 10 회 × 3). Shown under the record's own value.
 */
export function WorkoutEntries({ entries, onChange, parentCategoryId, lastWorkout, onLoadLast, mergeable = [], onMerge, uid }) {
  const { achievements, categories } = useApp()
  const byId = useMemo(() => new Map(categories.map(c => [c.id, c])), [categories])

  // Quick picks under the session's category (피트니스 → 러닝, 근력 운동, 벤치 프레스 …): all of
  // them when few, else only the leaves, else none (the picker still has everything).
  const leafChips = useMemo(() => {
    if (!parentCategoryId) return []
    const ids = getDescendantIds(parentCategoryId, categories)
    const leaves = ids.filter(id => !categories.some(c => c.parentId === id))
    const pick = ids.length <= MAX_LEAF_CHIPS ? ids : leaves.length <= MAX_LEAF_CHIPS ? leaves : []
    return pick.map(id => byId.get(id)).filter(Boolean)
  }, [parentCategoryId, categories, byId])

  const update = (key, patch) => onChange(entries.map(e => (e.key === key ? { ...e, ...patch } : e)))
  const setCategory = (entry, categoryId) => {
    // Start the first value in the unit that category's achievements use (스쿼트 → kg).
    const unit = categoryId ? achievementUnits(categoryId, achievements, categories)[0] ?? '' : ''
    const metrics = entry.metrics.map((m, i) => (i === 0 && !m.unit.trim() && unit ? { ...m, unit } : m))
    update(entry.key, { categoryId, metrics })
  }
  const add = () => onChange([...entries, { key: nextKey(), categoryId: null, label: '', tags: [], metrics: [emptyMetric()] }])
  const listId = `${uid}-entry-units`

  return (
    <section className="rounded-xl border border-line px-3.5 py-3" aria-labelledby={`${uid}-entries-title`}>
      <div className="flex items-center justify-between gap-2">
        <p id={`${uid}-entries-title`} className="field-label mb-0">종목 <span className="font-normal text-ink-3">(선택)</span></p>
        {lastWorkout && entries.length === 0 && (
          <button type="button" className="text-sm font-medium text-accent-ink hover:underline" onClick={onLoadLast}>
            지난 운동 불러오기 ({Number(lastWorkout.date.slice(5, 7))}/{Number(lastWorkout.date.slice(8, 10))})
          </button>
        )}
      </div>
      {mergeable.length > 0 && (
        <div className="mt-2 rounded-lg bg-accent-soft px-3 py-2 text-sm text-accent-ink">
          <p>같은 날 따로 남긴 {mergeable.map(r => categories.find(c => c.id === r.categoryId)?.name ?? '기록').join(', ')} 기록이 있어요.</p>
          <button type="button" className="mt-1 font-semibold underline underline-offset-2" onClick={onMerge}>
            {mergeable.length}개를 이 운동의 종목으로 합치기
          </button>
          <span className="block text-xs mt-0.5 opacity-80">저장하면 그 기록들은 지워지고 이 기록 안의 종목 줄이 돼요. 메모는 이 기록 메모에 이어 붙여요.</span>
        </div>
      )}
      <p className="field-hint mt-0.5 mb-2">
        하루 운동을 한 기록에 담아요. 종목마다 업적이 따로 계산되고, 횟수·연속 기록은 이 기록 한 번으로 세요.
        세트는 같은 값을 몇 번 했는지예요(10회 × 3세트 = 한 번에 10회, 합계 30회).
      </p>

      <ul className="space-y-2.5">
        {entries.map((entry, index) => (
          <li key={entry.key} className="rounded-lg bg-sunken/50 p-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <div className="flex-1 min-w-0">
                <CategoryPicker
                  id={`${uid}-entry-${entry.key}`}
                  value={entry.categoryId}
                  onChange={id => setCategory(entry, id)}
                  placeholder="어떤 종목인가요?"
                />
              </div>
              <button
                type="button"
                className="icon-btn flex-shrink-0"
                onClick={() => onChange(entries.filter(e => e.key !== entry.key))}
                aria-label={`종목 ${index + 1} 빼기`}
              >
                <XIcon size={16} />
              </button>
            </div>
            {!entry.categoryId && leafChips.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {leafChips.map(c => (
                  <button key={c.id} type="button" className="chip h-7 px-2.5" onClick={() => setCategory(entry, c.id)}>{c.name}</button>
                ))}
              </div>
            )}
            <input
              type="text"
              className="input h-9"
              value={entry.label}
              onChange={e => update(entry.key, { label: e.target.value })}
              placeholder="변형·기구 (예: 고블릿 덤벨, 인클라인)"
              maxLength={40}
              aria-label={`종목 ${index + 1} 변형`}
            />
            {entry.metrics.map((m, i) => (
              <MetricRow
                key={m.key}
                metric={m}
                label={`종목 ${index + 1} 수치 ${i + 1}`}
                listId={listId}
                onChange={next => update(entry.key, { metrics: entry.metrics.map(x => (x.key === m.key ? next : x)) })}
                onRemove={() => update(entry.key, { metrics: entry.metrics.filter(x => x.key !== m.key) })}
              />
            ))}
            <button
              type="button"
              className="chip h-7 px-2.5"
              onClick={() => update(entry.key, { metrics: [...entry.metrics, emptyMetric(entry.metrics.length === 1 && entry.metrics[0].unit === 'kg' ? '회' : '')] })}
            >
              <PlusIcon size={12} /> 수치 더하기
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-secondary btn-sm mt-2.5" onClick={add}>
        <PlusIcon size={14} /> 종목 추가
      </button>
      <datalist id={listId}>{COMMON_UNITS.map(u => <option key={u} value={u} />)}</datalist>
    </section>
  )
}
