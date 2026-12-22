const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
const menu = document.querySelector('#nav-links');
const quiz = document.querySelector('#quiz-form');
const quizResult = document.querySelector('#quiz-result');

// Ruaje temen e zgjedhur.
const savedTheme = localStorage.getItem('ecolife-theme');
if (savedTheme) root.dataset.theme = savedTheme;

function updateThemeButton() {
  const isLight = root.dataset.theme === 'light';
  const label = isLight ? 'Kalo në temën e errët' : 'Kalo në temën e çelët';
  themeButton.setAttribute('aria-label', label);
  themeButton.setAttribute('title', label);
  themeColor.setAttribute('content', isLight ? '#f6f7f2' : '#101b18');
}

updateThemeButton();

themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem('ecolife-theme', root.dataset.theme);
  updateThemeButton();
});

// Mbylle menune pasi zgjedhet nje lidhje.
document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

const answers = { q1: 'a', q2: 'b', q3: 'b' };

// Kontrollo pergjigjet e kuizit.
quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(quiz);
  const allAnswered = Object.keys(answers).every((question) => formData.has(question));

  quiz.querySelectorAll('label').forEach((label) => label.classList.remove('correct', 'wrong'));

  if (!allAnswered) {
    quizResult.textContent = 'Zgjidh një përgjigje për secilën pyetje.';
    quizResult.dataset.state = 'incomplete';
    return;
  }

  let score = 0;
  Object.entries(answers).forEach(([question, answer]) => {
    const selected = quiz.querySelector(`input[name="${question}"]:checked`);
    const isCorrect = selected.value === answer;
    selected.closest('label').classList.add(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) score++;
  });

  quizResult.textContent = score === 3
    ? 'Shkëlqyeshëm! I gjete të tria përgjigjet.'
    : `Ke ${score} nga 3 përgjigje të sakta. Provo përsëri!`;
  quizResult.dataset.state = score === 3 ? 'success' : 'retry';
});

// Pastro shenjat kur ndryshon pergjigjja.
quiz.addEventListener('change', () => {
  quizResult.textContent = '';
  quiz.querySelectorAll('label').forEach((label) => label.classList.remove('correct', 'wrong'));
});
