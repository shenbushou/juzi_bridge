const copyButton = document.querySelector('[data-copy]')
const task = document.getElementById('task')
copyButton.disabled = false
const zh = document.documentElement.lang === 'zh-CN'
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(task.textContent)
    copyButton.textContent = zh ? '已复制' : 'Copied'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(task)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copyButton.textContent = zh ? '已选中，请复制' : 'Selected, copy now'
  }
})
