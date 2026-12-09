import React, { useMemo } from 'react'
import { getTier, tint } from '@/constants/tiers.js'
import { glyphFor } from '@/constants/categoryIcons.js'
import { useAppOptional } from '@/context/AppContext.jsx'
import { CategoryGlyph } from './CategoryIcons.jsx'

/**
 * Round tier medal. The colour is the tier; the picture inside is the
 * achievement's own emoji (`icon`) or its category's pictogram (a star when it
 * has none). Earned: solid tier colour. Not yet: a faint outline.
 * Hidden and not yet earned: a neutral '?' so nothing is given away.
 *
 * Pass `achievement` for an achievement's medal, or `tier` alone for a plain
 * tier badge.
 */
export default function Medal({ achievement = null, tier, categoryId, icon, earned = false, hidden = false, size = 40, className = '' }) {
  const app = useAppOptional()
  const categories = app?.categories
  const t = getTier(tier ?? achievement?.tier)
  const catId = categoryId !== undefined ? categoryId : achievement?.categoryId
  const emoji = (icon !== undefined ? icon : achievement?.icon) || null
  const glyph = useMemo(
    () => (achievement || catId !== undefined ? glyphFor(catId, categories) : 'star'),
    [achievement, catId, categories],
  )
  const iconSize = Math.round(size * 0.5)
  const base = `inline-flex items-center justify-center rounded-full flex-shrink-0 select-none ${className}`
  const picture = emoji
    ? <span style={{ fontSize: Math.round(size * 0.48), lineHeight: 1 }}>{emoji}</span>
    : <CategoryGlyph name={glyph} size={iconSize} strokeWidth={earned ? 2.1 : 1.8} />

  if (hidden && !earned) {
    return (
      <span
        className={`${base} bg-sunken text-ink-3 font-semibold border border-dashed border-line-strong`}
        style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
        aria-hidden="true"
      >
        ?
      </span>
    )
  }

  if (earned) {
    return (
      <span
        className={`${base} text-white`}
        style={{
          width: size,
          height: size,
          background: t.color,
          boxShadow: `inset 0 0 0 ${Math.max(2, Math.round(size / 14))}px rgba(255,255,255,0.3), 0 1px 2px rgba(0,0,0,0.15)`,
        }}
        aria-hidden="true"
      >
        {picture}
      </span>
    )
  }

  return (
    <span
      className={base}
      style={{ width: size, height: size, background: tint(t.hex, 0.1), boxShadow: `inset 0 0 0 1.5px ${tint(t.hex, 0.5)}`, color: t.hex, opacity: emoji ? 0.55 : 1 }}
      aria-hidden="true"
    >
      {picture}
    </span>
  )
}

export function TierLabel({ tier, className = '' }) {
  const t = getTier(tier)
  return (
    <span className={`text-xs font-semibold ${className}`} style={{ color: t.ink }}>
      {t.label}
    </span>
  )
}
