/* ================================
   NAVBAR – scroll & mobile toggle
   ================================ */
const navbar   = document.getElementById('navbar');
const toggle   = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const allLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  highlightNav();
});

toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    toggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* Active nav highlight */
function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  allLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

/* ================================
   SCROLL REVEAL
   ================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ================================
   SKILL BARS – animate on scroll
   ================================ */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
        const target = bar.dataset.w + '%';
        setTimeout(() => bar.style.width = target, 200);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillSection = document.getElementById('skills');
if (skillSection) barObserver.observe(skillSection);

/* ================================
   CONTACT FORM
   ================================ */
const form      = document.getElementById('contactForm');
const btnLabel  = document.getElementById('btnLabel');
const submitBtn = document.getElementById('submitBtn');
const success   = document.getElementById('formSuccess');

const nameInput = document.getElementById('cName');
const emailInput = document.getElementById('cEmail');
const msgInput  = document.getElementById('cMsg');

const errName  = document.getElementById('errName');
const errEmail = document.getElementById('errEmail');
const errMsg   = document.getElementById('errMsg');

function setErr(input, errEl, msg) {
  errEl.textContent = msg;
  input.classList.toggle('err', !!msg);
}

function validateEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Reset errors
  setErr(nameInput, errName, '');
  setErr(emailInput, errEmail, '');
  setErr(msgInput, errMsg, '');
  success.classList.remove('show');

  let valid = true;

  if (!nameInput.value.trim()) {
    setErr(nameInput, errName, 'Please enter your name.');
    valid = false;
  }

  if (!validateEmail(emailInput.value.trim())) {
    setErr(emailInput, errEmail, 'Please enter a valid email.');
    valid = false;
  }

  if (!msgInput.value.trim()) {
    setErr(msgInput, errMsg, 'Please write a message.');
    valid = false;
  }

  if (!valid) return;

  // Simulate send
  submitBtn.disabled = true;
  btnLabel.textContent = 'Sending…';

  await new Promise(r => setTimeout(r, 1200));

  btnLabel.textContent = 'Send Message';
  submitBtn.disabled = false;
  form.reset();

  success.textContent = 'Thanks! I\'ll get back to you soon. 👋';
  success.classList.add('show');

  setTimeout(() => success.classList.remove('show'), 5000);
});

// Live validation clear
[nameInput, emailInput, msgInput].forEach(el => {
  el.addEventListener('input', () => {
    el.classList.remove('err');
  });
});
