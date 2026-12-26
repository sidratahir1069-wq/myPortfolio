// ==========================================================================
// Contact JS — Client-Side Validation & mailto Draft Launcher
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  if (!form || !status) return;

  const recipient = 'sidratahir1069@gmail.com';

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    status.classList.remove('is-error', 'is-info');

    if (!name || !email || !subject || !message) {
      status.textContent = 'Please fill in all fields before sending.';
      status.classList.add('is-error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.classList.add('is-error');
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    status.textContent =
      'Opening your email app with this message ready to send to sidratahir1069@gmail.com (no backend form server is configured yet).';
    status.classList.add('is-info');

    window.location.href = mailtoUrl;
  });
});
