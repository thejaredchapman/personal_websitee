// Light/dark handling for standalone articles that use /article-layout.css.
// - Inside the site's Writing window, the site owns the theme (HtmlArticle sets
//   data-theme on this page), so the toggle is hidden.
// - Opened on its own, the page uses the visitor's explicit site choice
//   (localStorage "theme-preference", shared with the site because it is the
//   same origin), otherwise the system setting. The toggle saves an explicit choice.
(function () {
  var KEY = 'theme-preference'
  var root = document.documentElement
  var framed = false
  try { framed = window.self !== window.top } catch { framed = true }
  if (framed) { root.classList.add('framed'); return }

  var stored = null
  try { stored = localStorage.getItem(KEY) } catch { /* storage blocked */ }
  if (stored === 'light' || stored === 'dark') root.setAttribute('data-theme', stored)

  var media = window.matchMedia('(prefers-color-scheme: dark)')
  function current() { return root.getAttribute('data-theme') || (media.matches ? 'dark' : 'light') }

  function label(button) {
    var next = current() === 'dark' ? 'light' : 'dark'
    button.textContent = next === 'dark' ? 'Dark mode' : 'Light mode'
    button.setAttribute('aria-label', 'Switch to ' + next + ' mode')
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme-toggle')
    if (!button) return
    label(button)
    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark'
      root.setAttribute('data-theme', next)
      try { localStorage.setItem(KEY, next) } catch { /* storage blocked */ }
      label(button)
    })
    media.addEventListener('change', function () { label(button) })
  })
})()
