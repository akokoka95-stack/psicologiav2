// ===== menú móvil =====
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== header con sombra al hacer scroll =====
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 12 ? '0 4px 20px rgba(51,48,44,0.08)' : 'none';
});

// ===== revelado suave al hacer scroll =====
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// ===== fecha mínima = hoy en el formulario =====
const fechaInput = document.getElementById('fecha');
if (fechaInput) {
  const today = new Date().toISOString().split('T')[0];
  fechaInput.setAttribute('min', today);
}

// ===== formulario de cita =====
const form = document.getElementById('appointmentForm');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    formNote.textContent = 'Por favor completa los campos requeridos antes de enviar.';
    formNote.style.color = '#9B4E39';
    form.reportValidity();
    return;
  }

  const nombre = document.getElementById('nombre').value.trim();

  // Aquí se conectaría con un backend real (email, CRM, WhatsApp, etc.)
  formNote.style.color = 'var(--terracotta-deep)';
  formNote.textContent = `Gracias, ${nombre}. Tu solicitud fue recibida y te contactaré en menos de 24 horas.`;

  form.reset();
});
