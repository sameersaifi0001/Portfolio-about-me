// =========================================================
// THEME TOGGLE (dark default, persists during session)
// =========================================================
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-toggle__icon');

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    themeIcon.textContent = '☀️';
    themeToggle.setAttribute('aria-pressed', 'true');
  } else {
    root.removeAttribute('data-theme');
    themeIcon.textContent = '🌙';
    themeToggle.setAttribute('aria-pressed', 'false');
  }
}

// Respect the visitor's OS preference on first load, then let them override it.
const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
let currentTheme = prefersLight ? 'light' : 'dark';
applyTheme(currentTheme);

themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(currentTheme);
});

// =========================================================
// MOBILE NAV
// =========================================================
const nav = document.getElementById('nav');
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

navBurger.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navBurger.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navBurger.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// CONTACT FORM VALIDATION
// =========================================================
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formStatus = document.getElementById('formStatus');

const errorEls = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  message: document.getElementById('messageError'),
};

function setError(input, errorEl, message) {
  if (message) {
    input.classList.add('is-invalid');
    errorEl.textContent = message;
  } else {
    input.classList.remove('is-invalid');
    errorEl.textContent = '';
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  let valid = true;

  if (nameInput.value.trim().length < 2) {
    setError(nameInput, errorEls.name, 'Please enter your name.');
    valid = false;
  } else {
    setError(nameInput, errorEls.name, '');
  }

  if (!isValidEmail(emailInput.value.trim())) {
    setError(emailInput, errorEls.email, 'Please enter a valid email address.');
    valid = false;
  } else {
    setError(emailInput, errorEls.email, '');
  }

  if (messageInput.value.trim().length < 10) {
    setError(messageInput, errorEls.message, 'Message should be at least 10 characters.');
    valid = false;
  } else {
    setError(messageInput, errorEls.message, '');
  }

  return valid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!validateForm()) {
    formStatus.textContent = 'Please fix the errors above and try again.';
    formStatus.style.color = 'var(--danger)';
    return;
  }

  // No backend is connected yet, so this opens the visitor's email client
  // pre-filled with their message. Swap this for a real API call or a
  // service like Formspree once one is set up.
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  const subject = encodeURIComponent(`Portfolio contact from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:sameersaifi9717@gmail.com?subject=${subject}&body=${body}`;

  formStatus.textContent = 'Opening your email app to send the message...';
  formStatus.style.color = 'var(--accent)';
  form.reset();
});

// Live-clear errors as the visitor types
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener('input', () => {
    if (input.classList.contains('is-invalid')) {
      validateForm();
    }
  });
});

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();
