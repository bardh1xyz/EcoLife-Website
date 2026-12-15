(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const menuButton = document.querySelector('.menu-toggle');
  const navCollapse = document.querySelector('#nav-links');
  const quiz = document.querySelector('#quiz-form');
  const quizResult = document.querySelector('#quiz-result');
  const themeKey = 'ecolife-theme';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // No saved choice = the CSS follows the system theme.
  try {
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      root.dataset.theme = savedTheme;
    }
  } catch {
    // Storage can be blocked; the button still works.
  }

  function getTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function updateThemeButton() {
    const nextTheme = getTheme() === 'light' ? 'dark' : 'light';
    const label = nextTheme === 'light' ? 'Kalo në temën e çelët' : 'Kalo në temën e errët';
    themeButton?.setAttribute('aria-label', label);
    themeButton?.setAttribute('title', label);
    themeColor?.setAttribute('content', getTheme() === 'light' ? '#f6f7f2' : '#101b18');
  }

  updateThemeButton();

  themeButton?.addEventListener('click', () => {
    const nextTheme = getTheme() === 'light' ? 'dark' : 'light';
    const applyTheme = () => {
      root.dataset.theme = nextTheme;
      updateThemeButton();
    };

    // Cross-fade between themes where the browser supports it.
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }

    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // Not saved, but the theme stays for this visit.
    }
  });

  // Add a shadow under the header once the page is scrolled.
  const header = document.querySelector('.site-header');
  const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Update the menu button label for screen readers.
  navCollapse?.addEventListener('show.bs.collapse', () => {
    menuButton?.setAttribute('aria-label', 'Mbyll menunë');
  });
  navCollapse?.addEventListener('hide.bs.collapse', () => {
    menuButton?.setAttribute('aria-label', 'Hap menunë');
  });

  function closeMobileMenu() {
    if (window.bootstrap && navCollapse?.classList.contains('show')) {
      window.bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  }

  // The links scroll by themselves (CSS); we only close the menu.
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // A tap outside the navbar also closes the menu.
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-nav')) closeMobileMenu();
  });

  // Highlight the menu link of the section in the middle of the screen.
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav-links a').forEach((link) => {
          link.classList.toggle('active', link.hash === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    document.querySelectorAll('main > section').forEach((section) => sectionObserver.observe(section));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  // Reveal each block once, with a short stagger for items in the same row.
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // done, stop watching it
        }
      });
    }, { rootMargin: '0px 0px -60px 0px' });

    root.classList.add('reveal-ready');
    document.querySelectorAll('.reveal').forEach((item) => {
      const siblings = Array.from(item.parentElement.children).filter(
        (sibling) => sibling.classList.contains('reveal')
      );
      const index = siblings.indexOf(item);
      item.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 80}ms`);
      revealObserver.observe(item);
    });
  }

  function clearMarks() {
    quiz.querySelectorAll('label').forEach((label) => label.classList.remove('correct', 'wrong'));
  }

  // A new choice removes the old result.
  quiz?.addEventListener('change', () => {
    clearMarks();
    quizResult.textContent = '';
  });

  quiz?.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = new FormData(quiz);
    const correctAnswers = { q1: 'a', q2: 'b', q3: 'b' };
    const allAnswered = Object.keys(correctAnswers).every((question) => answers.has(question));

    if (!allAnswered) {
      quizResult.textContent = 'Zgjidh një përgjigje për secilën pyetje.';
      quizResult.dataset.state = 'incomplete';
      return;
    }

    clearMarks();
    Object.entries(correctAnswers).forEach(([question, answer]) => {
      const chosen = quiz.querySelector(`input[name="${question}"]:checked`);
      chosen.closest('label').classList.add(chosen.value === answer ? 'correct' : 'wrong');
    });

    const score = Object.entries(correctAnswers).filter(
      ([question, answer]) => answers.get(question) === answer
    ).length;
    quizResult.textContent = score === 3
      ? 'Shkëlqyeshëm! I gjete të tria përgjigjet.'
      : `Ke ${score} nga 3 përgjigje të sakta. Provo përsëri!`;
    quizResult.dataset.state = score === 3 ? 'success' : 'retry';
  });
})();
