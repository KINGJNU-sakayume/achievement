import { describe, expect, it } from 'vitest'
import { backupReminder } from './backupReminder.js'

describe('backupReminder', () => {
  const today = '2026-12-09'
  it('stays quiet with few records or a recent backup', () => {
    expect(backupReminder({ recordCount: 9, lastBackupAt: null, today })).toBeNull()
    expect(backupReminder({ recordCount: 50, lastBackupAt: '2026-11-09', today })).toBeNull()
  })
  it('asks when there has never been a backup, or it is over 30 days old', () => {
    expect(backupReminder({ recordCount: 11, lastBackupAt: null, today })).toContain('기록이 11개')
    expect(backupReminder({ recordCount: 11, lastBackupAt: '2026-11-08', today })).toContain('31일 전')
  })
})
