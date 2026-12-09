// Achievement tiers, easiest first. A tier is how long an achievement takes at
// an ordinary pace (data/catalog/tierRules.js); the hint is shown when someone
// picks a tier in the editor.
//
// `hex` is used for tints computed in JS; `color`/`ink` are CSS variables so the
// medal fill and tier text can change with the colour scheme (see index.css).
export const TIERS = [
  { id: 'bronze', label: '브론즈', hint: '1주 안에 할 수 있는 일 · 첫 기록', hex: '#B7773F' },
  { id: 'silver', label: '실버', hint: '1주~1달 걸리는 목표 (7~29일)', hex: '#8E99A5' },
  { id: 'gold', label: '골드', hint: '1~3달 걸리는 목표 (30~90일)', hex: '#C9982A' },
  { id: 'platinum', label: '플래티넘', hint: '3달~1년 걸리는 목표 (91~359일)', hex: '#6F86A8' },
  { id: 'diamond', label: '다이아몬드', hint: '1년 이상 걸리거나 손에 꼽는 실력', hex: '#2C9DBD' },
].map((tier, rank) => ({
  ...tier,
  rank,
  color: `var(--tier-${tier.id})`,
  ink: `var(--tier-${tier.id}-ink)`,
}))

export const TIER_IDS = TIERS.map(t => t.id)

const TIER_BY_ID = Object.fromEntries(TIERS.map(t => [t.id, t]))

export function getTier(id) {
  return TIER_BY_ID[id] || TIER_BY_ID.bronze
}

export function tierLabel(id) {
  return getTier(id).label
}

/** '#RRGGBB' + alpha → 'rgba(...)' */
export function tint(hex, alpha) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}
