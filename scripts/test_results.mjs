// Offline checks for the shared result parser/formatter.
//   node scripts/test_results.mjs
import {
  formatDelta, formatResult, formatSeason, gradeForSeason, normalizeResult, parseResult,
} from '../shared/results.mjs'

const checks = []
const check = (label, actual, expected) => {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  checks.push(`${ok ? 'PASS' : 'FAIL'}  ${label}${ok ? '' : `\n      expected ${JSON.stringify(expected)}\n      got      ${JSON.stringify(actual)}`}`)
}

check('400m colon-before-hundredths', parseResult('400m', '1:28:15').value, 88.15)
check('400m decimal form', parseResult('400m', '1:28.15').value, 88.15)
check('100m comma decimal', parseResult('100m', '15,1').value, 15.1)
check('shot put comma decimal', parseResult('Shot Put', '2,45').value, 2.45)
check('field note is kept', parseResult('Shot Put', '4.17 (2kg not 1.5kg)').note, '2kg not 1.5kg')
check('NJ status', parseResult('Long Jump', 'NJ'), { value: null, status: 'no_valid_attempt', note: '' })
check('NT status', parseResult('Shot Put', 'NT'), { value: null, status: 'no_valid_attempt', note: '' })

check('format 400m', formatResult('400m', 88.15), '1:28.15')
check('format 100m', formatResult('100m', 15.1), '15.1')
check('format shot', formatResult('Shot Put', 2.45), '2.45m')
check('normalise 400m', normalizeResult('400m', '1:28:15'), '1:28.15')
check('normalise 100m', normalizeResult('100m', '15,1'), '15.1')
check('normalise shot', normalizeResult('Shot Put', '2,45'), '2.45')
check('normalise NT', normalizeResult('Shot Put', 'NT'), 'NT')

check('season display', formatSeason('2026-27'), '2026/27')
check('grade at 31 Dec', gradeForSeason('2016-05-01', '2025-26'), '9')

const faster = formatDelta('400m', 88.15, 82)
check('faster direction', faster.direction, 'better')
check('faster text', faster.text, '−6.15s (−7.0%)')
check('faster word', faster.word, 'faster')

const shorter = formatDelta('Long Jump', 2.99, 2.68)
check('shorter direction', shorter.direction, 'worse')
check('shorter text', shorter.text, '−0.31m (−10.4%)')
check('shorter word', shorter.word, 'shorter')

console.log(checks.join('\n'))
if (checks.some((c) => c.startsWith('FAIL'))) {
  console.error('\nSOME RESULT CHECKS FAILED')
  process.exit(1)
}
console.log(`\nAll ${checks.length} result checks passed.`)
