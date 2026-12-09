import { describe, it, expect } from 'vitest'
import { emptyMetric, recordToEntryForm, workoutError, workoutInput, workoutToForm } from './WorkoutFields.jsx'
import { recordFromInput } from '@/lib/appState.js'

const form = (patch = {}) => ({ ...workoutToForm(null), ...patch })
const metric = (value, unit = '', sets = '') => ({ ...emptyMetric(unit), value, sets })

describe('workout form', () => {
  it('round-trips a saved workout through the form', () => {
    const saved = recordFromInput({
      categoryId: 'fit', date: '2026-12-07', value: 57, unit: '분', tags: ['하체'],
      metrics: [{ value: 216, unit: 'kcal' }],
      entries: [{ categoryId: 'squat', label: '고블릿', metrics: [{ value: 10, unit: 'kg' }, { value: 10, unit: '회', sets: 3 }] }],
    })
    const again = recordFromInput({ ...saved, ...workoutInput({ ...workoutToForm(saved) }) })
    expect(again).toEqual(saved)
  })

  it("moves a unit typed into the value ('12kg') and skips blank rows", () => {
    const input = workoutInput(form({ entries: [{ key: 'e', categoryId: 'squat', label: '', tags: [], metrics: [metric('12kg'), metric('')] }] }))
    expect(input.entries[0].metrics).toEqual([{ value: 12, unit: 'kg', sets: '' }])
  })

  it('explains what is wrong: a word, a missing unit, a row without a category, bad sets', () => {
    expect(workoutError(form({ metrics: [metric('많이', '분')] }))).toMatch('숫자가 아니에요')
    expect(workoutError(form({ metrics: [metric('40')] }))).toMatch('단위를 적어 주세요')
    expect(workoutError(form({ entries: [{ key: 'e', categoryId: null, label: '', tags: [], metrics: [metric('10', 'kg')] }] }))).toMatch('카테고리를 골라')
    expect(workoutError(form({ sets: '2.5' }))).toMatch('세트는')
    expect(workoutError(form({ metrics: [metric('40', '분')], sets: '3' }))).toBeNull()
  })

  it('turns a separate same-day record into a row, with its own tags as the variation', () => {
    const row = recordToEntryForm({ categoryId: 'squat', value: 30, unit: null, tags: ['고블릿', '덤벨', '하체'] }, ['하체'], '회')
    expect(row).toMatchObject({ categoryId: 'squat', label: '고블릿 덤벨', tags: ['고블릿', '덤벨'] })
    expect(row.metrics.map(m => [m.value, m.unit])).toEqual([['30', '회']])
  })
})
