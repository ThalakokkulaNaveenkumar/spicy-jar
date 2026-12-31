document.addEventListener('DOMContentLoaded', () => {
  const phoneEl = document.getElementById('contact-phone');
  const emailEl = document.getElementById('contact-email');
  const addressEl = document.getElementById('contact-address');
  const waLink = document.getElementById('whatsapp-link');

  const phone = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.phone) || '+91 93462 31922';
  const email = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.email) || 'orders@spicyjar.in';
  const address = (typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.address) || 'Hyderabad, Telangana, India';

  if (phoneEl) phoneEl.textContent = phone;
  if (emailEl) emailEl.textContent = email;
  if (addressEl) addressEl.textContent = address;

  if (waLink) {
    const cleanPhone = phone.replace(/\D/g, '');
    const msg = encodeURIComponent('Hi Spicy Jar! I have a question about your pickles/podis.');
    waLink.href = `https://wa.me/${cleanPhone}?text=${msg}`;
  }

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('.submit-btn');
      const name = document.getElementById('name').value.trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          if (status) {
            status.textContent = `Thanks, ${name}! Your message has been sent. We'll get back to you soon.`;
            status.hidden = false;
          }
          form.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (error) {
        if (status) {
          status.textContent = 'Something went wrong. Please try again or message us on WhatsApp.';
          status.hidden = false;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  }
});