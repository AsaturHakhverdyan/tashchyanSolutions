// ===== Year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Sticky nav background on scroll =====
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// ===== Mobile menu =====
const burger = document.getElementById('burger');
const links = document.querySelector('.nav__links');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Card hover glow follows cursor =====
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});

// ===== Form submit via Formspree (AJAX, no page reload) =====
const form = document.getElementById('quoteForm');
const note = document.getElementById('formNote');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Guard: remind to configure Formspree endpoint
  if (form.action.includes('YOUR_FORM_ID')) {
    note.textContent = 'Form is not configured yet — add your Formspree ID in index.html.';
    note.className = 'form__note err';
    return;
  }

  note.textContent = '';
  note.className = 'form__note';
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });

    if (res.ok) {
      form.reset();
      note.textContent = '✓ Thank you! Your request has been sent. We’ll contact you shortly.';
      note.className = 'form__note ok';
    } else {
      const data = await res.json().catch(() => ({}));
      note.textContent = data?.errors?.[0]?.message || 'Something went wrong. Please call us instead.';
      note.className = 'form__note err';
    }
  } catch {
    note.textContent = 'Network error. Please try again or call (747) 292-9920.';
    note.className = 'form__note err';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send request';
  }
});
