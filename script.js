const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');
const passwordOutput = document.getElementById('passwordOutput');
const generateButton = document.getElementById('generateButton');
const refreshButton = document.getElementById('refreshButton');
const copyButton = document.getElementById('copyButton');
const copyFeedback = document.getElementById('copyFeedback');
const strengthText = document.getElementById('strengthText');
const strengthFill = document.getElementById('strengthFill');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const validationModal = new bootstrap.Modal(document.getElementById('validationModal'));

const characterSets = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/|~'
};

lengthRange.addEventListener('input', () => {
  lengthValue.textContent = lengthRange.value;
});

function getSelectedSets() {
  return Object.keys(characterSets)
    .filter(type => document.getElementById(type).checked)
    .map(type => characterSets[type]);
}

// Use the Web Crypto API instead of Math.random for stronger random selection.
function secureRandomIndex(max) {
  const randomValues = new Uint32Array(1);
  const limit = Math.floor(0xFFFFFFFF / max) * max;
  let value;

  do {
    crypto.getRandomValues(randomValues);
    value = randomValues[0];
  } while (value >= limit);

  return value % max;
}

function shuffleSecurely(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = secureRandomIndex(i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function buildPassword() {
  const selectedSets = getSelectedSets();

  if (selectedSets.length === 0) {
    validationModal.show();
    return;
  }

  const excludeSimilar = document.getElementById('excludeSimilar').checked;
  const excludeAmbiguous = document.getElementById('excludeAmbiguous').checked;
  const similarCharacters = 'il1Lo0O';
  const ambiguousCharacters = '{}[]()/\\\'"`~,;:.<>';

  const filterCharacters = (characters) => [...characters].filter(char => {
    if (excludeSimilar && similarCharacters.includes(char)) return false;
    if (excludeAmbiguous && ambiguousCharacters.includes(char)) return false;
    return true;
  }).join('');

  const usableSets = selectedSets.map(filterCharacters).filter(set => set.length > 0);

  if (usableSets.length === 0) {
    validationModal.show();
    return;
  }

  const allCharacters = [...new Set(usableSets.join(''))];
  const desiredLength = Number(lengthRange.value);

  // Include at least one character from every selected category.
  const passwordCharacters = usableSets.map(set => set[secureRandomIndex(set.length)]);

  while (passwordCharacters.length < desiredLength) {
    passwordCharacters.push(allCharacters[secureRandomIndex(allCharacters.length)]);
  }

  const password = shuffleSecurely(passwordCharacters).slice(0, desiredLength).join('');
  passwordOutput.textContent = password;
  passwordOutput.classList.remove('placeholder');
  copyButton.disabled = false;
  copyFeedback.textContent = '';
  updateStrength(password, usableSets.length);
}

function updateStrength(password, categoryCount) {
  let score = 0;
  if (password.length >= 12) score++;
  if (password.length >= 20) score++;
  if (categoryCount >= 3) score++;
  if (categoryCount === 4) score++;

  const levels = [
    { label: 'Weak', width: '25%', color: '#e66b6b' },
    { label: 'Fair', width: '45%', color: '#e7a33c' },
    { label: 'Good', width: '65%', color: '#d0b43b' },
    { label: 'Strong', width: '82%', color: '#39b98a' },
    { label: 'Excellent', width: '100%', color: '#269d79' }
  ];

  const level = levels[score];
  strengthText.textContent = level.label;
  strengthFill.style.width = level.width;
  strengthFill.style.background = level.color;
}

async function copyPassword() {
  const password = passwordOutput.textContent;
  if (!password || passwordOutput.classList.contains('placeholder')) return;

  try {
    await navigator.clipboard.writeText(password);
    copyFeedback.textContent = '✓ Password copied to clipboard';
  } catch (error) {
    // Fallback for browsers where Clipboard API is unavailable.
    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = password;
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand('copy');
    temporaryInput.remove();
    copyFeedback.textContent = '✓ Password copied to clipboard';
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeToggle.querySelector('.theme-label').textContent = isDark ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  localStorage.setItem('keycraft-theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
  const savedTheme = localStorage.getItem('keycraft-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.textContent = '☀';
    themeToggle.querySelector('.theme-label').textContent = 'Light mode';
    themeToggle.setAttribute('aria-label', 'Switch to light theme');
  }
}

generateButton.addEventListener('click', buildPassword);
refreshButton.addEventListener('click', buildPassword);
copyButton.addEventListener('click', copyPassword);
themeToggle.addEventListener('click', toggleTheme);
loadTheme();
