/**
 * ============================================
 * GAME FEAST — About Page JavaScript (about.js)
 * Contact form validation, FAQ accordion
 * ============================================
 */

// ---- Contact Form Validation ----
(function initContactForm() {
  var form = document.getElementById('contactForm');
  var successEl = document.getElementById('contactSuccess');
  var sendAnotherBtn = document.getElementById('sendAnother');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var isValid = true;

    // Name validation
    var name = document.getElementById('contactName');
    var nameError = document.getElementById('nameError');
    if (!name.value.trim()) {
      nameError.classList.add('visible');
      name.style.borderColor = 'var(--color-accent)';
      isValid = false;
    } else {
      nameError.classList.remove('visible');
      name.style.borderColor = '';
    }

    // Email validation
    var email = document.getElementById('contactEmail');
    var emailError = document.getElementById('emailError');
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      emailError.classList.add('visible');
      email.style.borderColor = 'var(--color-accent)';
      isValid = false;
    } else {
      emailError.classList.remove('visible');
      email.style.borderColor = '';
    }

    // Subject validation
    var subject = document.getElementById('contactSubject');
    var subjectError = document.getElementById('subjectError');
    if (!subject.value) {
      subjectError.classList.add('visible');
      subject.style.borderColor = 'var(--color-accent)';
      isValid = false;
    } else {
      subjectError.classList.remove('visible');
      subject.style.borderColor = '';
    }

    // Message validation
    var message = document.getElementById('contactMessage');
    var messageError = document.getElementById('messageError');
    if (!message.value.trim() || message.value.trim().length < 10) {
      messageError.classList.add('visible');
      message.style.borderColor = 'var(--color-accent)';
      isValid = false;
    } else {
      messageError.classList.remove('visible');
      message.style.borderColor = '';
    }

    // If all valid, show success
    if (isValid) {
      form.style.display = 'none';
      successEl.classList.add('visible');
      showToast('Message sent successfully!', 'success');
    }
  });

  // Reset form on "Send Another"
  if (sendAnotherBtn) {
    sendAnotherBtn.addEventListener('click', function () {
      form.reset();
      form.style.display = 'block';
      successEl.classList.remove('visible');

      // Clear all error states
      document.querySelectorAll('.form-error').forEach(function (el) {
        el.classList.remove('visible');
      });
      document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(function (el) {
        el.style.borderColor = '';
      });
    });
  }

  // Real-time validation feedback (clear errors on input)
  var inputs = form.querySelectorAll('.form-input, .form-textarea, .form-select');
  inputs.forEach(function (input) {
    input.addEventListener('input', function () {
      this.style.borderColor = '';
      var errorEl = this.parentElement.querySelector('.form-error');
      if (errorEl) errorEl.classList.remove('visible');
    });
  });
})();

// ---- FAQ Accordion ----
(function initFAQ() {
  var faqList = document.getElementById('faqList');
  if (!faqList) return;

  var questions = faqList.querySelectorAll('.faq-item__question');

  questions.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = this.closest('.faq-item');
      var isOpen = item.classList.contains('open');

      // Close all others (accordion behavior)
      faqList.querySelectorAll('.faq-item').forEach(function (faq) {
        faq.classList.remove('open');
        faq.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();
