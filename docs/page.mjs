import { paginate } from './example/paginate.mjs'
import { check } from './example/test.mjs'

const en = new URLSearchParams(location.search).get('lang') === 'en'
const t = (zh, english) => en ? english : zh
const el = id => document.getElementById(id)
if (en) {
  document.documentElement.lang = 'en'
  document.title = 'Where did row 8 go? Debug pagination with MCP and VS Code · Juzi Bridge'
  for (const item of document.querySelectorAll('[data-en]')) item.textContent = item.dataset.en
  Object.assign(el('lang'), { href: '?lang=zh', lang: 'zh-CN', textContent: '中文' })
  el('guide').href = 'https://github.com/shenbushou/juzi_bridge/blob/main/README.en.md'
  el('film').href = 'watch-en.html'
  el('feature').href = el('product').href = 'features-en.html'
}

function fixed(rows, page, size) {
  const start = (page - 1) * size
  return rows.slice(start, start + size)
}
let stage = 0
let selected = 2
let tests = null
const tabs = Array.from(el('tabs').children)
const steps = [
  ['read_files', t('先读分页函数。试着切换页码，看看哪几条记录丢了。', 'Inspect the function. Switch pages to see which rows are missing.'),t('运行测试','Run tests')],
  ['run_command', t('第 1、2 页各少一条。slice 不包含结束位置，多减的 1 恰好删掉了每个满页的最后一条。','Pages 1 and 2 are short. The end of slice is exclusive. Subtracting 1 drops the last row of every full page.'),t('应用一行修复','Apply one-line fix')],
  ['apply_patch', t('去掉多余的 − 1。预览已经更新，接下来用相同的测试检查所有页面。','Remove the extra − 1. The preview has updated. Run the same tests on all three pages.'),t('重新测试','Rerun tests')],
  ['run_command', t('两页都补回了缺失的记录，最后一页仍然只有两条。可以下载下方文件在本机复现。','Both missing rows are back. The last page still has two rows. Download the files below to reproduce this locally.'),t('再试一次','Try again')]
]

function render() {
  const patched = stage >= 2
  const fn = patched ? fixed : paginate
  const rows = fn([1,2,3,4,5,6,7,8,9,10], selected, 4)
  const expected = [[1,2,3,4],[5,6,7,8],[9,10]][selected - 1]
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-pressed', String(i + 1 === selected))
    tab.setAttribute('aria-label', t('第 ' + (i+1) + ' 页','Page ' + (i+1)))
  })
  el('rows').replaceChildren(...expected.map(n => {
    const card = document.createElement('span')
    card.textContent = String(n).padStart(2,'0')
    if (!rows.includes(n)) card.className = 'missing'
    if (patched && (n===4 || n===8)) card.className = 'back'
    return card
  }))
  el('caption').textContent = t('实际 '+rows.length+' 条，预期 '+expected.length+' 条', rows.length+' rows returned · '+expected.length+' expected')
  el('before').hidden = patched
  el('after').hidden = !patched
  el('output').replaceChildren()
  if (!tests) {
    el('output').textContent = stage===2 ? t('代码已更新，等待重新测试。','Code changed. Ready to retest.') : t('等待运行测试…','Ready to run the tests…')
  } else {
    for (const {page, want, got, ok} of tests) {
      const line = document.createElement('div')
      line.className = ok ? 'pass' : 'fail'
      line.textContent = (ok ? 'PASS' : 'FAIL') + '  ' + t('第 ' + page + ' 页', 'Page ' + page) + '    [' + got.join(', ') + ']' + (ok ? '' : '  →  [' + want.join(', ') + ']')
      el('output').append(line)
    }
  }
  const [tool, hint, button] = steps[stage]
  el('count').textContent = '0'+(stage+1)+' / 04'
  el('tool').textContent = tool
  el('hint').textContent = hint
  el('next').textContent = button + '  →'
  el('next').disabled = false
  el('reset').hidden = stage===0 || stage===3
}
function reset() {
  stage = 0
  selected = 2
  tests = null
  render()
}
tabs.forEach((tab,i) => tab.addEventListener('click', () => {selected=i+1;render()}))
el('reset').addEventListener('click',reset)
el('next').addEventListener('click', () => {
  if (stage===3) return reset()
  stage++
  tests = stage===1 ? check(paginate) : stage===3 ? check(fixed) : null
  render()
})
render()
