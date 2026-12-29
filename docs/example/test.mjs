import { paginate } from './paginate.mjs'

export function check(pageFn) {
  const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  const expected = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10]]
  return expected.map((want, index) => {
    const got = pageFn(rows, index + 1, 4)
    const ok = JSON.stringify(want) === JSON.stringify(got)
    return { page: index + 1, want, got, ok }
  })
}

if (typeof window === 'undefined') {
  const results = check(paginate)
  for (const { page, want, got, ok } of results) {
    console.log(ok ? 'PASS' : 'FAIL', 'page', page, 'expected', want, 'got', got)
  }
  if (results.some(row => !row.ok)) process.exitCode = 1
}
