import { describe, expect, it } from 'vitest'
import { categories } from '@/data/categories.js'
import { COLLECTION_ROOT_IDS, RELATED_COLLECTIONS, groupByRoot, relatedCollectionIds, rootGroupOf } from './categoryGroups.js'

describe('category groups', () => {
  const ids = new Set(categories.map(c => c.id))

  it('names only categories that exist, and maps habit roots to collection subcategories', () => {
    for (const id of COLLECTION_ROOT_IDS) expect(ids.has(id), id).toBe(true)
    for (const [from, to] of Object.entries(RELATED_COLLECTIONS)) {
      expect(ids.has(from), from).toBe(true)
      expect(rootGroupOf(from)).toBe('habit')
      for (const id of to) {
        const c = categories.find(x => x.id === id)
        expect(c, id).toBeTruthy()
        expect(COLLECTION_ROOT_IDS).toContain(c.parentId)
      }
    }
  })

  it('splits roots into 기록하는 분야 and 인생 도감, user roots with the habits', () => {
    const roots = [...categories.filter(c => !c.parentId), { id: 'cat-mine', name: '내 것', parentId: null }]
    const groups = groupByRoot(roots)
    expect(groups.map(g => g.label)).toEqual(['기록하는 분야', '인생 도감'])
    expect(groups[1].items.map(c => c.id)).toEqual(COLLECTION_ROOT_IDS)
    expect(groups[0].items.at(-1).id).toBe('cat-mine')
    expect(groupByRoot([{ id: 'cat-fitness' }]).map(g => g.id)).toEqual(['habit'])
  })

  it('finds related collections through ancestors, skipping deleted ones', () => {
    expect(relatedCollectionIds('cat-international', categories)).toEqual(['cat-travel-experiences'])
    expect(relatedCollectionIds('cat-running', categories)).toEqual([])
    expect(relatedCollectionIds('cat-travel', categories.filter(c => c.id !== 'cat-travel-experiences'))).toEqual([])
  })
})
