for (const button of document.querySelectorAll('[data-copy]')) {
  const {copy, success, fallback} = button.dataset
  const source = document.getElementById(copy)
  const status = document.getElementById(copy + '-status')
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.textContent)
      status.textContent = success
    } catch {
      status.textContent = fallback
    }
  })
}
