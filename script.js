// Theme
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  root.dataset.theme = theme;

  let text = 'Kalo në temën e çelët';
  let color = '#101b18';

  if (theme === 'light') {
    text = 'Kalo në temën e errët';
    color = '#f6f7f2';
  }

  themeButton.setAttribute('aria-label', text);
  themeButton.setAttribute('title', text);
  themeColor.setAttribute('content', color);
}

// saved theme
let startTheme = localStorage.getItem('ecolife-theme');

if (!startTheme) {
  if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    startTheme = 'light';
  } else {
    startTheme = 'dark';
  }
}

setTheme(startTheme);

themeButton.addEventListener('click', function () {
  let newTheme = 'light';

  if (root.dataset.theme === 'light') {
    newTheme = 'dark';
  }

  setTheme(newTheme);
  localStorage.setItem('ecolife-theme', newTheme);
});

// dropdown
const menu = document.querySelector('#nav-links');
const links = document.querySelectorAll('.site-nav a');

// mbylle menune kur klikohet nje link
for (const link of links) {
  link.addEventListener('click', function () {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
}

// kuizi
const quiz = document.querySelector('#quiz-form');
const result = document.querySelector('#quiz-result');
const labels = quiz.querySelectorAll('label');

// quiz color cleaning
function clearColors() {
  for (const label of labels) {
    label.classList.remove('correct', 'wrong');
  }
}

quiz.addEventListener('submit', function (event) {
  event.preventDefault(); // mos e rifresko faqen
  clearColors();

  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');

  if (!q1 || !q2 || !q3) {
    result.textContent = 'Zgjidh një përgjigje për secilën pyetje.';
    result.dataset.state = 'incomplete';
    return;
  }

  let score = 0;

  // kontrollo pyetjet
  function check(selected, correctAnswer) {
    if (selected.value === correctAnswer) {
      selected.parentElement.classList.add('correct');
      score++;
    } else {
      selected.parentElement.classList.add('wrong');
    }
  }

  check(q1, 'a');
  check(q2, 'b');
  check(q3, 'b');

  if (score === 3) {
    result.textContent = 'Shkëlqyeshëm! I gjete të tria përgjigjet.';
    result.dataset.state = 'success';
  } else {
    result.textContent = 'Ke ' + score + ' nga 3 përgjigje të sakta. Provo përsëri!';
    result.dataset.state = 'retry';
  }
});

// fshirja e rezultatit ne ndryshim
quiz.addEventListener('change', function () {
  result.textContent = '';
  clearColors();
});
