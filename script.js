(function () {
  'use strict';

  // Mobile navigation
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMenuOpen(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.classList.toggle('hidden', !open);
    menuIconOpen.classList.toggle('hidden', open);
    menuIconClose.classList.toggle('hidden', !open);
  }

  menuToggle.addEventListener('click', function () {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Reservation form
  const form = document.getElementById('reservation-form');
  const successPanel = document.getElementById('success-panel');
  const submitBtn = document.getElementById('submit-btn');
  const newReservationBtn = document.getElementById('new-reservation-btn');
  const dateInput = document.getElementById('date');

  // Set minimum date to today
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  dateInput.min = yyyy + '-' + mm + '-' + dd;

  const fields = [
    { id: 'name', validate: validateName },
    { id: 'email', validate: validateEmail },
    { id: 'phone', validate: validatePhone },
    { id: 'date', validate: validateDate },
    { id: 'time', validate: validateRequired },
    { id: 'party', validate: validateRequired },
  ];

  function validateName(value) {
    if (!value.trim()) return 'Please enter your name.';
    if (value.trim().length < 2) return 'Name must be at least 2 characters.';
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Please enter your email.';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(value.trim())) return 'Please enter a valid email address.';
    return '';
  }

  function validatePhone(value) {
    if (!value.trim()) return 'Please enter your phone number.';
    const digits = value.replace(/\D/g, '');
    if (digits.length < 10) return 'Please enter a valid phone number.';
    return '';
  }

  function validateDate(value) {
    if (!value) return 'Please select a date.';
    if (value < dateInput.min) return 'Please choose today or a future date.';
    return '';
  }

  function validateRequired(value) {
    if (!value) return 'This field is required.';
    return '';
  }

  function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + '-error');
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  }

  function clearAllErrors() {
    fields.forEach(function (field) {
      showError(field.id, '');
    });
  }

  function validateForm() {
    let valid = true;
    fields.forEach(function (field) {
      const input = document.getElementById(field.id);
      const message = field.validate(input.value);
      showError(field.id, message);
      if (message) valid = false;
    });
    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearAllErrors();

    if (!validateForm()) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    setTimeout(function () {
      form.classList.add('hidden');
      successPanel.classList.remove('hidden');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request Reservation';
      successPanel.focus();
    }, 800);
  });

  newReservationBtn.addEventListener('click', function () {
    form.reset();
    clearAllErrors();
    dateInput.min = yyyy + '-' + mm + '-' + dd;
    successPanel.classList.add('hidden');
    form.classList.remove('hidden');
    document.getElementById('name').focus();
  });

  // Live validation on blur
  fields.forEach(function (field) {
    const input = document.getElementById(field.id);
    input.addEventListener('blur', function () {
      const message = field.validate(input.value);
      showError(field.id, message);
    });
  });
})();
