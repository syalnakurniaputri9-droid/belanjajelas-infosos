/* Checkout: tambahan opsional, metode bayar, total biaya */
(function () {
  window.baseTotal = 105000;
  let addonTotal = 0;

  function formatRp(num) {
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function updateTotals() {
    const total = window.baseTotal + addonTotal;
    const formatted = formatRp(total);
    document.getElementById('total-price').textContent = formatted;
    document.getElementById('pay-btn-label').textContent = 'Bayar Total ' + formatted;
    const row = document.getElementById('addon-summary-row');
    const val = document.getElementById('addon-summary-val');
    if (addonTotal > 0) {
      row.hidden = false;
      val.textContent = formatRp(addonTotal);
    } else {
      row.hidden = true;
    }
  }

  document.querySelectorAll('.addon-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const isChecked = btn.getAttribute('aria-checked') === 'true';
      const next = !isChecked;
      const price = parseInt(btn.getAttribute('data-addon-price'), 10);
      const thumb = btn.querySelector('.addon-thumb');
      btn.setAttribute('aria-checked', String(next));
      if (next) {
        addonTotal += price;
        btn.classList.remove('bg-light-surface-container-highest', 'border-light-outline');
        btn.classList.add('bg-light-primary', 'border-light-primary');
        thumb.classList.remove('bg-light-on-surface-variant', 'translate-x-1');
        thumb.classList.add('bg-light-on-primary', 'translate-x-7');
      } else {
        addonTotal -= price;
        btn.classList.add('bg-light-surface-container-highest', 'border-light-outline');
        btn.classList.remove('bg-light-primary', 'border-light-primary');
        thumb.classList.add('bg-light-on-surface-variant', 'translate-x-1');
        thumb.classList.remove('bg-light-on-primary', 'translate-x-7');
      }
      updateTotals();
    });
  });

  const payOptions = document.querySelectorAll('.pay-option');
  payOptions.forEach(opt => {
    opt.addEventListener('click', function () {
      payOptions.forEach(o => {
        o.classList.remove('bg-light-surface-container-low', 'border-2', 'border-light-primary');
        o.classList.add('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant');
        const icon = o.querySelector('.material-symbols-outlined');
        icon.textContent = 'radio_button_unchecked';
        icon.classList.remove('text-light-primary');
        icon.classList.add('text-light-on-surface-variant');
      });
      opt.classList.add('bg-light-surface-container-low', 'border-2', 'border-light-primary');
      opt.classList.remove('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant');
      const icon = opt.querySelector('.material-symbols-outlined');
      icon.textContent = 'radio_button_checked';
      icon.classList.add('text-light-primary');
      icon.classList.remove('text-light-on-surface-variant');
    });
  });

  document.getElementById('pay-btn').addEventListener('click', function () {
    document.getElementById('pay-btn-label').textContent = 'Pesanan Terkonfirmasi Aman';
  });
})();
