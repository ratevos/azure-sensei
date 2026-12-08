(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* Scroll reveal. Anything already on screen is shown at once, so nothing flashes. */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!reduce && 'IntersectionObserver' in window) {
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add('in');
    });
    root.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.transitionDelay = Math.min(siblings, 5) * 60 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
  }

  /* Terminal demo: types the prompt, then the answer arrives line by line.
     Click the terminal to skip to the end; Replay runs it again. */
  var term = document.querySelector('.term');
  if (term) {
    var typed = term.querySelector('.t-typed');
    var lines = Array.prototype.slice.call(term.querySelectorAll('.t-line'));
    var replay = term.querySelector('.term-replay');
    var fullText = typed.getAttribute('data-text');
    var run = 0;

    var finish = function () {
      run++;
      typed.textContent = fullText;
      term.classList.remove('is-typing');
      lines.forEach(function (l) { l.classList.add('on'); });
      replay.hidden = reduce;
    };

    var play = function () {
      var id = ++run;
      replay.hidden = true;
      typed.textContent = '';
      lines.forEach(function (l) { l.classList.remove('on'); });
      term.classList.add('is-playing', 'is-typing');
      var i = 0;
      var typeNext = function () {
        if (id !== run) return;
        if (i < fullText.length) {
          typed.textContent += fullText.charAt(i++);
          setTimeout(typeNext, 22 + Math.random() * 30);
        } else {
          term.classList.remove('is-typing');
          setTimeout(showNext, 450);
        }
      };
      var n = 0;
      var showNext = function () {
        if (id !== run) return;
        if (n < lines.length) {
          lines[n].classList.add('on');
          var wait = lines[n].classList.contains('t-head') ? 380 : 230;
          n++;
          setTimeout(showNext, wait);
        } else {
          replay.hidden = false;
        }
      };
      setTimeout(typeNext, 500);
    };

    if (reduce) {
      finish();
    } else {
      play();
      term.addEventListener('click', function (e) {
        if (e.target === replay) return;
        if (replay.hidden) finish();
      });
      replay.addEventListener('click', play);
    }
  }

  /* Install tabs, with arrow-key navigation */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var select = function (tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on && !reduce) {
        panel.classList.remove('enter');
        void panel.offsetWidth;
        panel.classList.add('enter');
      }
    });
    if (focus) tab.focus();
  };
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next, true); }
    });
  });

  /* Copy buttons */
  Array.prototype.forEach.call(document.querySelectorAll('.copy'), function (button) {
    button.addEventListener('click', function () {
      var text = button.parentElement.querySelector('code').textContent;
      navigator.clipboard.writeText(text).then(function () {
        button.textContent = 'Copied';
        button.classList.add('done');
        setTimeout(function () { button.textContent = 'Copy'; button.classList.remove('done'); }, 1600);
      }, function () {
        button.textContent = 'Press Ctrl+C';
      });
    });
  });
})();
