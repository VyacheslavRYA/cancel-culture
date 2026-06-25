/* ===========================
   CANCEL CULTURE SITE — JS
=========================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- ЗАГРУЗЧИК ----
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
  }, 1500);


  // ---- ПРОГРЕСС-БАР + АКТИВНАЯ СЕКЦИЯ ----
  const progressBar = document.getElementById('progressBar');
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min((scrollTop / docHeight) * 100, 100);
    progressBar.style.width = progress + '%';
  }

  function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - window.innerHeight * 0.4;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    updateProgress();
    updateActiveNav();
  }, { passive: true });


  // ---- REVEAL ON SCROLL ----
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Задержка для последовательного появления соседних элементов
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay * 100);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    // Добавляем небольшую задержку каждому последующему элементу в секции
    el.dataset.delay = i % 5;
    revealObserver.observe(el);
  });


  // ---- СЧЁТЧИК ЦИФР ----
  const statNums = document.querySelectorAll('.stat-num[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, target);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 1800;
    const start = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.round(easeOut(progress) * target);
      el.textContent = value;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }


  // ---- МОБИЛЬНОЕ МЕНЮ ----
  const burger = document.getElementById('burger');
  const sideNav = document.getElementById('sideNav');

  burger.addEventListener('click', () => {
    sideNav.classList.toggle('open');
    const isOpen = sideNav.classList.contains('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Закрываем при клике на ссылку
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      sideNav.classList.remove('open');
    });
  });

  // Закрываем при клике вне меню
  document.addEventListener('click', (e) => {
    if (!sideNav.contains(e.target) && !burger.contains(e.target)) {
      sideNav.classList.remove('open');
    }
  });


  // ---- ПАРАЛЛАКС ФОНОВОГО ТЕКСТА ----
  const heroBgText = document.querySelector('.hero-bg-text');
  if (heroBgText) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = document.getElementById('hero').offsetHeight;
      if (scrollY < heroHeight) {
        const shift = scrollY * 0.3;
        heroBgText.style.transform = `translateY(calc(-50% + ${shift}px))`;
      }
    }, { passive: true });
  }


  // ---- HOVER-ЭФФЕКТ НА КЕЙС-КАРТОЧКАХ ----
  const caseCards = document.querySelectorAll('.case-card');
  caseCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-2px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
  caseCards.forEach(card => {
    card.style.transition = 'transform 0.3s ease, border-color 0.3s ease';
  });


  // ---- SMOOTH SCROLL ДЛЯ НАВИГАЦИИ ----
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ---- ИНИЦИАЛИЗАЦИЯ ----
  updateProgress();
  updateActiveNav();

});
