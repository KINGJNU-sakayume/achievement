import React, { useDeferredValue, useId, useMemo, useState } from 'react'
import Medal from './Medal.jsx'
import { useApp } from '@/context/AppContext.jsx'
import { manualCandidates, manualPool } from '@/utils/suggestions.js'
import { CheckIcon, PlusIcon, XIcon } from './Icons.jsx'

/**
 * Record form section: check off 직접 체크 (manual) achievements with this
 * record — '병장 만기전역' → 전역: 엔딩 크레딧. They're dated with the record.
 * Shown only when the category has unearned manual achievements.
 */
export default function ManualCheckPicker({ categoryId, memo, tags, selected, onChange }) {
  const { achievements, categories } = useApp()
  const uid = useId()
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const deferredMemo = useDeferredValue(memo)

  const hasAny = useMemo(
    () => manualPool({ categoryId, achievements, categories }).length > 0,
    [categoryId, achievements, categories],
  )
  const suggestions = useMemo(
    () => manualCandidates({ categoryId, memo: deferredMemo, tags, query: deferredQuery, achievements, categories, limit: 6 }),
    [categoryId, deferredMemo, tags, deferredQuery, achievements, categories],
  )
  if (!categoryId || !hasAny) return null

  const byId = new Map(achievements.map(a => [a.id, a]))
  const picked = selected.map(id => byId.get(id)).filter(Boolean)
  const toggle = (id) => onChange(selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id])
  const shown = suggestions.filter(a => !selected.includes(a.id))

  return (
    <section className="rounded-xl border border-line px-3.5 py-3" aria-labelledby={`${uid}-title`}>
      <p id={`${uid}-title`} className="field-label mb-0.5">직접 체크 업적도 함께 달성</p>
      <p className="text-xs text-ink-3 mb-2">전역·생일처럼 직접 체크하는 업적을 이 기록의 날짜로 달성해요.</p>

      {picked.length > 0 && (
        <ul className="space-y-1.5 mb-2">
          {picked.map(a => (
            <li key={a.id} className="flex items-center gap-2.5">
              <Medal achievement={a} earned size={24} />
              <span className="flex-1 min-w-0 truncate text-sm font-semibold text-ink">{a.title}</span>
              <button type="button" className="icon-btn w-7 h-7" onClick={() => toggle(a.id)} aria-label={`${a.title} 빼기`}>
                <XIcon size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <input
        type="search"
        className="input h-9 text-sm"
        placeholder="업적 이름으로 찾기"
        value={query}
        onChange={e => setQuery(e.target.value)}
        aria-label="직접 체크 업적 찾기"
      />
      {shown.length > 0 ? (
        <ul className="mt-2 space-y-1">
          {shown.map(a => (
            <li key={a.id}>
              <button type="button" onClick={() => toggle(a.id)} className="w-full flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-left hover:bg-sunken">
                <Medal achievement={a} size={24} />
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-sm font-medium text-ink">{a.title}</span>
                  <span className="block truncate text-xs text-ink-3">{a.description}</span>
                </span>
                <PlusIcon size={14} className="flex-shrink-0 text-accent-ink" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-xs text-ink-3 flex items-center gap-1">
          {query.trim() ? '찾는 업적이 없어요.' : picked.length > 0 ? <><CheckIcon size={12} /> 저장하면 함께 달성돼요.</> : '메모나 태그에 맞는 업적이 있으면 여기에 보여요.'}
        </p>
      )}
    </section>
  )
}
