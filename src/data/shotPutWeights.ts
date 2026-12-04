/**
 * Junior shot-put weights by grade and gender, in kilograms.
 *
 * Source: Athletics Waikato-Bay of Plenty Children's Track & Field Handbook,
 * implement weights table (NZCAA grades 7–14), cross-checked against the
 * Pakuranga and CHB club tables (both reproduce the same NZCAA weights).
 *
 * TODO confirm with the club before relying on this for published
 * comparability notes. Shot put is the only event in the current measurement
 * data whose implement changes by grade, so it is the only spec kept here.
 */
const GIRLS: Record<string, number> = {
  7: 1,
  8: 1.5,
  9: 1.5,
  10: 2,
  11: 2,
  12: 3,
  13: 3,
  14: 3,
}

const BOYS: Record<string, number> = {
  7: 1,
  8: 1.5,
  9: 1.5,
  10: 2,
  11: 3,
  12: 3,
  13: 4,
  14: 5,
}

export function shotPutWeight(gender: string, grade: string): number | null {
  const g = String(gender || '').trim().toUpperCase().charAt(0)
  const table = g === 'F' || g === 'G' ? GIRLS : g === 'M' || g === 'B' ? BOYS : null
  if (!table) return null
  const kg = table[String(grade || '').trim()]
  return kg ?? null
}

/** True only when both grades have a known weight and they match. */
export function sameShotPutWeight(gender: string, gradeA: string, gradeB: string): boolean {
  const a = shotPutWeight(gender, gradeA)
  const b = shotPutWeight(gender, gradeB)
  return a != null && b != null && Math.abs(a - b) < 1e-9
}

export function shotPutWeightLabel(gender: string, grade: string): string {
  const kg = shotPutWeight(gender, grade)
  return kg == null ? '' : `${kg}kg`
}
