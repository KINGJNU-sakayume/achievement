// Tier rules for the built-in catalog (docs/achievement-system.md, 5장).
//
// A tier is how long an achievement takes at an ordinary pace:
//
//   브론즈    under a week        (하루 안에, 처음 해 보는 일)
//   실버      1 week – 1 month    (7–29일)
//   골드      1 – 3 months        (30–90일)
//   플래티넘  3 months – 1 year   (91–359일)
//   다이아    a year or more      (360일 이상) — or a top-1% feat
//
// For conditions that are about time and repetition the days are counted, so
// the tier follows mechanically and achievements.test.js checks it:
//   streak N / days N      → N days
//   period_streak W weeks  → 7W days, M months → 30M days
//   count / tag_count N    → N × the days one occasion usually takes (PACE)
// When only a few occasions are needed (3 trips abroad), the tier goes at most
// two steps above what that number of daily records would give. A threshold
// (하루 만 보 이상, 주 3일 이상) may lift it one more step.
//
// Value goals (single, cumulative, …), one-off tagged events and manual
// achievements are judged with the same table in the docs: how long the
// preparation takes, or how rare the event is.

export const TIER_BANDS = [7, 30, 91, 360] // days at which silver, gold, platinum and diamond start

/** Days one occasion takes at an ordinary pace. Anything not listed: 1 (can be done daily). */
const WEEKLY = 7
const MONTHLY = 30

export const CATEGORY_PACE = {
  'cat-travel': WEEKLY,
  'cat-domestic': WEEKLY,
  'cat-camping': WEEKLY,
  'cat-blood-donation': 14, // plasma and platelets: every two weeks at most
  'cat-international': 180,
  'cat-certificates': 180,
}

export const TAG_PACE = {
  완독: WEEKLY, 완곡: WEEKLY, 완성: WEEKLY, PB: WEEKLY, PR: WEEKLY,
  섬: WEEKLY, 차박: WEEKLY, 뮤지컬: WEEKLY, 연극: WEEKLY, 콘서트: WEEKLY,
  미드: WEEKLY, 애니: WEEKLY, 천만영화: WEEKLY, 특강: WEEKLY, 독서모임: WEEKLY,
  커피챗: WEEKLY, 멘토링: WEEKLY, 발표: WEEKLY, 둘레길: WEEKLY, 업힐: WEEKLY,
  크루: WEEKLY, 당일치기: WEEKLY, 효도: WEEKLY, 목욕: WEEKLY, 중고거래: WEEKLY,
  새친구: WEEKLY, 시집: WEEKLY, 논픽션: WEEKLY, 소설: WEEKLY, 박물관: WEEKLY,
  대회: MONTHLY, 수료: MONTHLY, 출시: MONTHLY, 프로젝트완료: MONTHLY, 회고: MONTHLY,
  결산: MONTHLY, 배당: MONTHLY, 예산성공: MONTHLY, 기념일: MONTHLY, 생일: MONTHLY,
}

const TIERS = ['bronze', 'silver', 'gold', 'platinum', 'diamond']

/** Tier index (0–4) for a number of days. */
export function bandOf(days) {
  let rank = 0
  for (const start of TIER_BANDS) if (days >= start) rank++
  return rank
}

function paceOf(achievement) {
  const c = achievement.condition
  if (c.type === 'tag_count' && TAG_PACE[c.tag] != null) return TAG_PACE[c.tag]
  return CATEGORY_PACE[achievement.categoryId] ?? 1
}

/**
 * The tiers a built-in achievement may have under the rules above, or null when
 * its tier is a judgement call (value goals, one-off events, manual, meta).
 */
export function allowedTiers(achievement) {
  const c = achievement.condition
  let rank
  switch (c.type) {
    case 'action':
      rank = 0
      break
    case 'streak':
    case 'days':
      rank = bandOf(c.target)
      break
    case 'period_streak': {
      const minDays = c.minDays ?? 1
      const span = c.target * (c.period === 'week' ? 7 : 30)
      rank = Math.min(bandOf(span), bandOf(c.target * minDays) + 2)
      break
    }
    case 'count':
    case 'tag_count':
      rank = Math.min(bandOf(c.target * paceOf(achievement)), bandOf(c.target) + 2)
      break
    default:
      return null
  }
  const lifted = c.minValue != null || (c.type === 'period_streak' && (c.minDays ?? 1) >= 3)
  return TIERS.slice(rank, Math.min(rank + (lifted ? 2 : 1), TIERS.length))
}
