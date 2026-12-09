// When to nudge the user to download a backup. Everything lives in this
// browser only, so a lost browser profile loses every record.

import { daysBetween, todayStr } from './dates.js'

export const BACKUP_MIN_RECORDS = 10
export const BACKUP_MAX_AGE_DAYS = 30

/**
 * A short reason to back up now, or null. Asks once there are at least ten
 * records and there's no backup yet, or the last one is over 30 days old.
 */
export function backupReminder({ recordCount, lastBackupAt, today = todayStr() }) {
  if (recordCount < BACKUP_MIN_RECORDS) return null
  if (!lastBackupAt) return `기록이 ${recordCount}개 쌓였는데 아직 백업한 적이 없어요. 브라우저 데이터가 지워지면 되찾을 수 없으니 백업 파일을 받아 두세요.`
  const age = daysBetween(lastBackupAt, today)
  if (age > BACKUP_MAX_AGE_DAYS) return `마지막 백업이 ${age}일 전이에요. 그 뒤에 남긴 기록도 지키려면 새 백업 파일을 받아 두세요.`
  return null
}
