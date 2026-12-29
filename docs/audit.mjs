import { paginate } from './example/paginate.mjs'
import { check } from './example/test.mjs'
import { sweep } from './example/verify.mjs'

const options = [
  paginate,
  (rows, page, size) => {
    const start = (page - 1) * size
    return rows.slice(start, start + 4)
  },
  (rows, page, size) => {
    const start = (page - 1) * size
    return rows.slice(start, start + size)
  }
]
const byId = id => document.getElementById(id)
const count = byId('total'), size = byId('size')
const buttons = Array.from(document.querySelectorAll('.versions button'))
const analyses = options.map(fn => ({ sample: check(fn), all: sweep(fn) }))
let choice = 1
const matrix = byId('matrix')
const cells = []
for (let s = 1; s <= 8; s++) {
  const label = document.createElement('span')
  label.textContent = s
  matrix.append(label)
  for (let n = 0; n <= 20; n++) {
    const cell = document.createElement('i')
    cell.addEventListener('click', () => { count.value = n; size.value = s; render() })
    cells.push(cell)
    matrix.append(cell)
  }
}
const list = items => '[' + items.join(', ') + ']'
function render() {
  const { sample, all } = analyses[choice]
  const chosen = all.find(c => c.size === Number(size.value) && c.count === Number(count.value))
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === choice)))
  byId('basic').textContent = sample.filter(p => p.ok).length + ' / ' + sample.length
  byId('broad').textContent = all.filter(c => c.ok).length + ' / ' + all.length
  byId('totalOut').textContent = count.value
  byId('sizeOut').textContent = size.value
  cells.forEach((el, i) => {
    const c = all[i]
    el.className = (c.ok ? 'success' : 'failure') + (c === chosen ? ' selected' : '')
    el.title = c.count + ' 条，每页 ' + c.size + ' 条，' + (c.ok ? '通过' : '失败')
  })
  const fail = chosen.pages.find(p => !p.ok)
  byId('verdict').textContent = fail ? '第 ' + fail.page + ' 页有误' : '这组输入通过'
  byId('verdict').className = fail ? 'fail' : 'pass'
  const p = fail || chosen.pages[0]
  byId('example').textContent = '第 ' + p.page + ' 页应为 ' + list(p.want) + '\n实际返回 ' + list(p.got)
}
buttons.forEach((b, i) => b.addEventListener('click', () => { choice = i; render() }))
for (const input of [count, size]) input.addEventListener('input', render)
render()
