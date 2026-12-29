import { paginate } from './paginate.mjs'

// Check each row's page by its index. The expected result never uses slice().
export function audit(fn, count, size) {
  const rows = Array.from({ length: count }, (_, i) => i + 1)
  const pages = []
  // Check the first empty page too, including when count is zero.
  for (let page = 1; page <= Math.ceil(count / size) + 1; page++) {
    const want = rows.filter((_, i) => Math.floor(i / size) + 1 === page)
    const got = fn([...rows], page, size)
    const ok = Array.isArray(got) && got.length === want.length &&
      want.every((v, i) => v === got[i])
    pages.push({ page, want, got, ok })
  }
  return { count, size, pages, ok: pages.every(p => p.ok) }
}

export function sweep(fn) {
  const cases = []
  for (let size = 1; size <= 8; size++) {
    for (let count = 0; count <= 20; count++) cases.push(audit(fn, count, size))
  }
  return cases
}

if (typeof window === 'undefined') {
  const cases = sweep(paginate)
  const failed = cases.filter(c => !c.ok)
  console.log('PASS', cases.length - failed.length, '/', cases.length)
  if (failed.length) {
    const { count, size, pages } = failed[0]
    const { page, want, got } = pages.find(p => !p.ok)
    console.log('FAIL', { count, size, page, want, got })
    process.exitCode = 1
  }
}
