/* Privasi: sakelar pengaturan privasi */
(function () {
  document.querySelectorAll('.priv-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const isChecked = btn.getAttribute('aria-checked') === 'true';
      const next = !isChecked;
      const thumb = btn.querySelector('.priv-thumb');
      btn.setAttribute('aria-checked', String(next));
      if (next) {
        btn.classList.remove('bg-light-surface-container-highest', 'border-light-outline');
        btn.classList.add('bg-light-primary', 'border-light-primary');
        thumb.classList.remove('bg-light-on-surface-variant', 'translate-x-1');
        thumb.classList.add('bg-light-on-primary', 'translate-x-7');
      } else {
        btn.classList.add('bg-light-surface-container-highest', 'border-light-outline');
        btn.classList.remove('bg-light-primary', 'border-light-primary');
        thumb.classList.add('bg-light-on-surface-variant', 'translate-x-1');
        thumb.classList.remove('bg-light-on-primary', 'translate-x-7');
      }
    });
  });
})();
