export function paginate(rows, page, size) {
  const start = (page - 1) * size
  return rows.slice(start, start + size - 1)
}
