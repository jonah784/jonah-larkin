// Mobile nav toggle
(function () {
  var burger = document.querySelector('.nav__burger');
  var mobileNav = document.querySelector('.mobile-nav');
  if (!burger || !mobileNav) return;
  burger.addEventListener('click', function () {
    mobileNav.classList.toggle('is-open');
    burger.classList.toggle('is-active');
  });
  mobileNav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileNav.classList.remove('is-open');
      burger.classList.remove('is-active');
    });
  });
})();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Scroll reveal
(function () {
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(function (el) { observer.observe(el); });
})();

// Animated stat counters
(function () {
  var stats = document.querySelectorAll('.stat__num[data-target]');
  if (!stats.length) return;
  var animated = false;

  function animateCounters() {
    if (animated) return;
    animated = true;
    stats.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      if (!target || isNaN(target)) return;
      var suffix = el.getAttribute('data-suffix') || '';
      var prefix = el.getAttribute('data-prefix') || '';
      var duration = 1500;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);
        el.textContent = prefix + current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = prefix + target.toLocaleString() + suffix;
      }
      requestAnimationFrame(step);
    });
  }

  if ('IntersectionObserver' in window) {
    var statsSection = document.querySelector('.s-stats');
    if (!statsSection) return;
    var observer = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.unobserve(entries[0].target);
      }
    }, { threshold: 0.3 });
    observer.observe(statsSection);
  }
})();

// Form handling
(function () {
  var form = document.getElementById('apply-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('[name="_gotcha"]').value) return;

    var required = form.querySelectorAll('[required]');
    var valid = true;
    required.forEach(function (field) {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#c44';
      } else {
        field.style.borderColor = '';
      }
    });
    if (!valid) return;

    var btn = form.querySelector('.btn--full');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (res) {
        if (res.ok) {
          form.style.display = 'none';
          document.getElementById('form-success').hidden = false;
        } else {
          btn.textContent = 'Send';
          btn.disabled = false;
          alert('Something went wrong. Please try again or email directly.');
        }
      })
      .catch(function () {
        btn.textContent = 'Send';
        btn.disabled = false;
        alert('Connection error. Please try again.');
      });
  });

  form.querySelectorAll('[required]').forEach(function (field) {
    field.addEventListener('input', function () { this.style.borderColor = ''; });
  });
})();
