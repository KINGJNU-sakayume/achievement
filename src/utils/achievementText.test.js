import { describe, expect, it } from 'vitest'
import { deleteImpactText } from './achievementText.js'

const list = (id, title, ...ids) => ({ id, title, condition: { type: 'meta_list', achievementIds: ids } })
const plain = (id, title) => ({ id, title, condition: { type: 'action' } })

describe('deleteImpactText', () => {
  it('says nothing about bundles when none use it', () => {
    expect(deleteImpactText('a', [plain('a', '첫 러닝'), list('m', '묶음', 'b')])).toBe('기록은 그대로 남아요.')
  })

  it('names bundles that get easier and ones left empty', () => {
    const achievements = [
      plain('a', '첫 러닝'), plain('b', '첫 벤치'),
      list('m1', '올라운더', 'a', 'b'),
      list('m2', '러닝 입문', 'a'),
      list('m3', '중복 묶음', 'a', 'a'),
    ]
    const text = deleteImpactText('a', achievements)
    expect(text).toContain("'올라운더'의 조건에서 빠져서")
    expect(text).toContain("'러닝 입문', '중복 묶음'은 조건이 비어 달성할 수 없게 돼요")
    expect(text.endsWith('기록은 그대로 남아요.')).toBe(true)
  })

  it('shortens a long list', () => {
    const achievements = [plain('a', 'A'), ...[1, 2, 3, 4, 5].map(n => list(`m${n}`, `묶음${n}`, 'a', 'b'))]
    expect(deleteImpactText('a', achievements)).toContain("'묶음1', '묶음2', '묶음3' 외 2개의 조건에서")
  })
})
