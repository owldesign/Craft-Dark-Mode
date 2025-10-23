

Garnish.$doc.ready(function() {

  const targetDiv = document.getElementById('announcements-btn');
  targetDiv.insertAdjacentHTML('beforebegin', '<button class="theme-toggle" id="theme-toggle" title="Toggles light & dark" aria-label="auto" aria-live="polite"> <svg class="sun-and-moon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"> <mask class="moon" id="moon-mask"> <rect x="0" y="0" width="100%" height="100%" fill="white" /> <circle cx="24" cy="10" r="6" fill="black" /> </mask> <circle class="sun" cx="12" cy="12" r="6" mask="url(#moon-mask)" fill="currentColor" /> <g class="sun-beams" stroke="currentColor"> <line x1="12" y1="1" x2="12" y2="3" /> <line x1="12" y1="21" x2="12" y2="23" /> <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /> <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /> <line x1="1" y1="12" x2="3" y2="12" /> <line x1="21" y1="12" x2="23" y2="12" /> <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /> <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /> </g> </svg> </button>');

  reflectPreference()

  document
    .querySelector('#theme-toggle')
    .addEventListener('click', onClick)

  // const htmlElement = document.documentElement;
  //
  // // Load preference from localStorage
  // if (localStorage.getItem('darkMode') === 'enabled') {
  //   htmlElement.classList.add('dark');
  // }
  //
  // // Toggle dark mode
  // toggleButton.addEventListener('click', () => {
  //   const isDark = htmlElement.classList.toggle('dark');
  //   if (isDark) {
  //     localStorage.setItem('darkMode', 'enabled');
  //   } else {
  //     localStorage.removeItem('darkMode');
  //   }
  // });
})

const storageKey = 'theme-preference';

const onClick = () => {
  // flip current value
  theme.value = theme.value === 'light'
    ? 'dark'
    : 'light'

  setPreference()
}

const setPreference = () => {
  localStorage.setItem(storageKey, theme.value)
  reflectPreference()
}

const getColorPreference = () => {
  if (localStorage.getItem(storageKey))
    return localStorage.getItem(storageKey)
  else
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
}
const reflectPreference = () => {
  document.firstElementChild
    .setAttribute('data-theme', theme.value)

  document
    .querySelector('#theme-toggle')
    ?.setAttribute('aria-label', theme.value)
}

const theme = {
  value: getColorPreference(),
}

// sync with system changes
window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', ({matches:isDark}) => {
    theme.value = isDark ? 'dark' : 'light'
    setPreference()
  })

reflectPreference()

