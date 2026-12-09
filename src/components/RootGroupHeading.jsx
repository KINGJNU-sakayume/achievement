import React from 'react'

/**
 * Heading over one of the two kinds of top-level category
 * (기록하는 분야 / 인생 도감, constants/categoryGroups.js).
 * `compact` is the small label used inside category lists.
 */
export default function RootGroupHeading({ group, as: Tag = 'h2', compact = false, id }) {
  if (compact) {
    return (
      <Tag id={id} className="px-2 pt-3 pb-1 text-xs font-semibold text-ink-3" title={group.hint}>
        {group.label}
      </Tag>
    )
  }
  return (
    <Tag id={id} className="flex items-center gap-3 pt-2">
      <span className="text-sm font-semibold text-ink-2 whitespace-nowrap">{group.label}</span>
      <span className="text-xs text-ink-3 whitespace-nowrap hidden sm:inline">{group.hint}</span>
      <span className="flex-1 border-t border-line" aria-hidden="true" />
    </Tag>
  )
}
