/* UnikWare – contact form (Web3Forms) */
(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  if (!form) return;

  var submitBtn = document.getElementById('submitBtn');
  var formSuccess = document.getElementById('formSuccess');
  var formErrMsg = document.getElementById('formErrorMsg');
  var accessKey =
    (window.UNIKWARE_CONFIG && window.UNIKWARE_CONFIG.web3formsAccessKey) || 'YOUR_ACCESS_KEY';

  var validators = {
    'cf-name': {
      el: null,
      errEl: null,
      test: function (v) {
        return v.trim().length >= 2;
      },
      msg: 'Please enter your full name.',
    },
    'cf-email': {
      el: null,
      errEl: null,
      test: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
      },
      msg: 'Please enter a valid email address.',
    },
    'cf-service': {
      el: null,
      errEl: null,
      test: function (v) {
        return v !== '';
      },
      msg: 'Please select a service.',
    },
    'cf-message': {
      el: null,
      errEl: null,
      test: function (v) {
        return v.trim().length >= 10;
      },
      msg: 'Please describe your project (at least 10 characters).',
    },
  };

  Object.keys(validators).forEach(function (id) {
    validators[id].el = document.getElementById(id);
    validators[id].errEl = document.getElementById('err-' + id.replace('cf-', ''));
  });

  /* Preselect enquiry type from ?service= (product page CTAs) */
  try {
    var want = new URLSearchParams(window.location.search).get('service');
    if (want) {
      var sel = document.getElementById('cf-service');
      Array.prototype.forEach.call(sel.options, function (opt) {
        if (opt.value.toLowerCase().indexOf(want.toLowerCase()) !== -1) sel.value = opt.value;
      });
    }
  } catch (e) {}

  function fieldInput(el) {
    return el.closest('.input-wrap').querySelector('input, select, textarea');
  }

  function validateField(id) {
    var rule = validators[id];
    if (!rule || !rule.el) return true;
    var valid = rule.test(rule.el.value);
    var input = fieldInput(rule.el);
    if (input) input.classList.toggle('invalid', !valid);
    if (rule.errEl) rule.errEl.textContent = valid ? '' : rule.msg;
    return valid;
  }

  function validateAll() {
    return Object.keys(validators).map(validateField).every(Boolean);
  }

  Object.keys(validators).forEach(function (id) {
    var rule = validators[id];
    if (!rule.el) return;
    rule.el.addEventListener('blur', function () {
      validateField(id);
    });
    rule.el.addEventListener('input', function () {
      var input = fieldInput(rule.el);
      if (input && input.classList.contains('invalid')) validateField(id);
    });
  });

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.querySelector('.btn-label').hidden = loading;
    submitBtn.querySelector('.btn-loading').hidden = !loading;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formSuccess.hidden = true;
    formErrMsg.hidden = true;

    if (!validateAll()) return;

    setLoading(true);

    var params = {
      from_name: document.getElementById('cf-name').value.trim(),
      from_email: document.getElementById('cf-email').value.trim(),
      phone: document.getElementById('cf-phone').value.trim() || 'Not provided',
      company: document.getElementById('cf-company').value.trim() || 'Not provided',
      service: document.getElementById('cf-service').value,
      message: document.getElementById('cf-message').value.trim(),
    };

    if (accessKey === 'YOUR_ACCESS_KEY') {
      var body = encodeURIComponent(
        'Name: ' +
          params.from_name +
          '\nEmail: ' +
          params.from_email +
          '\nPhone: ' +
          params.phone +
          '\nCompany: ' +
          params.company +
          '\nService: ' +
          params.service +
          '\n\nMessage:\n' +
          params.message
      );
      window.location.href =
        'mailto:hello@unikware.in?subject=' +
        encodeURIComponent('New Enquiry – ' + params.service) +
        '&body=' +
        body;
      setLoading(false);
      return;
    }

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: accessKey,
        subject: 'New Enquiry – ' + params.service + ' | UnikWare',
        from_name: params.from_name,
        email: params.from_email,
        phone: params.phone,
        company: params.company,
        service: params.service,
        message: params.message,
        botcheck: '',
      }),
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        setLoading(false);
        if (data.success) {
          form.reset();
          form.querySelectorAll('.invalid').forEach(function (el) {
            el.classList.remove('invalid');
          });
          formSuccess.hidden = false;
          formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
          throw new Error(data.message || 'Submission failed');
        }
      })
      .catch(function () {
        setLoading(false);
        formErrMsg.hidden = false;
        formErrMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
  });
})();
