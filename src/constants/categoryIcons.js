// Which pictogram (components/CategoryIcons.jsx) a default category shows in
// achievement medals. A category without an entry uses its nearest ancestor's;
// with none at all (a top-level category someone made, or no category), a star.

export const CATEGORY_GLYPHS = {
  'cat-fitness': 'dumbbell',
  'cat-running': 'run',
  'cat-walking': 'footprints',
  'cat-hiking': 'mountain',
  'cat-cycling': 'bike',
  'cat-swimming': 'waves',
  'cat-strength': 'dumbbell',
  'cat-machine-weights': 'dumbbell',
  'cat-calisthenics': 'pullup',
  'cat-yoga': 'lotus',

  'cat-health': 'heartPulse',
  'cat-sleep': 'moon',
  'cat-no-alcohol': 'noGlass',
  'cat-no-smoking': 'noSmoke',

  'cat-nutrition': 'apple',
  'cat-meal-prep': 'pot',
  'cat-hydration': 'drop',

  'cat-learning': 'gradCap',
  'cat-books': 'book',
  'cat-courses': 'screen',
  'cat-study': 'pencil',
  'cat-languages': 'speech',

  'cat-mindfulness': 'lotus',
  'cat-journaling': 'journal',
  'cat-gratitude': 'heart',
  'cat-digital-detox': 'noPhone',

  'cat-travel': 'plane',
  'cat-domestic': 'pin',
  'cat-international': 'globe',
  'cat-camping': 'tent',

  'cat-culture': 'ticket',
  'cat-movies': 'film',
  'cat-performances': 'mic',
  'cat-exhibitions': 'frame',

  'cat-creative': 'palette',
  'cat-writing': 'pen',
  'cat-music': 'note',
  'cat-drawing': 'brush',
  'cat-photography': 'camera',

  'cat-career': 'briefcase',
  'cat-certificates': 'award',
  'cat-networking': 'users',

  'cat-finance': 'coins',
  'cat-investing': 'trendUp',
  'cat-saving': 'piggy',
  'cat-budgeting': 'receipt',

  'cat-tech': 'code',
  'cat-algorithms': 'nodes',

  'cat-social': 'handHeart',
  'cat-donation': 'gift',
  'cat-blood-donation': 'bloodDrop',

  'cat-relationships': 'users',
  'cat-family': 'homeHeart',

  'cat-home': 'home',
  'cat-cleaning': 'sparkles',
  'cat-pets': 'paw',

  'cat-life-milestones': 'flag',
  'cat-age-milestones': 'cake',
  'cat-education-milestones': 'gradCap',
  'cat-military-milestones': 'shield',
  'cat-career-milestones': 'briefcase',
  'cat-home-milestones': 'key',
  'cat-relationship-milestones': 'rings',
  'cat-family-milestones': 'homeHeart',
  'cat-money-milestones': 'coins',

  'cat-experience-points': 'compass',
  'cat-food-experiences': 'utensils',
  'cat-travel-experiences': 'compass',
  'cat-culture-experiences': 'ticket',
  'cat-hobby-experiences': 'gamepad',
  'cat-social-experiences': 'users',
  'cat-digital-experiences': 'phone',
  'cat-civic-experiences': 'building',
  'cat-mobility-experiences': 'car',

  'cat-chaos-events': 'zap',
  'cat-luck-events': 'clover',
  'cat-mishap-events': 'oops',
  'cat-survival-events': 'lifebuoy',
  'cat-weird-events': 'question',

  'cat-legendary-life': 'crown',
  'cat-power-fame': 'crown',
  'cat-business-wealth': 'trendUp',
  'cat-world-feats': 'trophy',
  'cat-space-impossible': 'rocket',
}

/**
 * Glyph name for a category: its own, else the nearest ancestor's, else 'star'.
 * `categories` is the flat list (for ancestors of categories someone made).
 */
export function glyphFor(categoryId, categories = []) {
  const parentOf = new Map(categories.map(c => [c.id, c.parentId ?? null]))
  const seen = new Set()
  let id = categoryId ?? null
  while (id != null && !seen.has(id)) {
    if (CATEGORY_GLYPHS[id]) return CATEGORY_GLYPHS[id]
    seen.add(id)
    id = parentOf.get(id) ?? null
  }
  return 'star'
}
