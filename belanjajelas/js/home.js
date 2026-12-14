/* Beranda: Mode Mudah (teks besar), filter kategori, tombol suara pencarian */
(function () {
  const easyBtn = document.getElementById('easy-mode-btn');
  const easyThumb = document.getElementById('easy-mode-thumb');
  const titles = document.querySelectorAll('.product-title');
  const prices = document.querySelectorAll('.product-price');
  const extras = document.querySelectorAll('.product-extra');
  let easyMode = false;

  easyBtn.addEventListener('click', function () {
    easyMode = !easyMode;
    easyBtn.setAttribute('aria-checked', String(easyMode));
    if (easyMode) {
      easyBtn.classList.remove('bg-light-surface-container-highest', 'border-light-outline');
      easyBtn.classList.add('bg-light-primary', 'border-light-primary');
      easyThumb.classList.remove('bg-light-on-surface-variant', 'translate-x-1');
      easyThumb.classList.add('bg-light-on-primary', 'translate-x-7');
      titles.forEach(el => { el.classList.remove('text-title-md'); el.classList.add('text-headline-md'); });
      prices.forEach(el => { el.classList.remove('text-mono-md'); el.classList.add('text-headline-md'); });
      extras.forEach(el => { el.hidden = true; });
    } else {
      easyBtn.classList.add('bg-light-surface-container-highest', 'border-light-outline');
      easyBtn.classList.remove('bg-light-primary', 'border-light-primary');
      easyThumb.classList.add('bg-light-on-surface-variant', 'translate-x-1');
      easyThumb.classList.remove('bg-light-on-primary', 'translate-x-7');
      titles.forEach(el => { el.classList.add('text-title-md'); el.classList.remove('text-headline-md'); });
      prices.forEach(el => { el.classList.add('text-mono-md'); el.classList.remove('text-headline-md'); });
      extras.forEach(el => { el.hidden = false; });
    }
  });

  const chips = document.querySelectorAll('.cat-chip');
  const cards = document.querySelectorAll('.product-card');
  chips.forEach(chip => {
    chip.addEventListener('click', function () {
      const cat = chip.getAttribute('data-cat');
      chips.forEach(c => {
        c.classList.remove('bg-light-primary', 'text-light-on-primary');
        c.classList.add('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface');
      });
      chip.classList.add('bg-light-primary', 'text-light-on-primary');
      chip.classList.remove('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface');
      cards.forEach(card => {
        card.hidden = !(cat === 'semua' || card.getAttribute('data-category') === cat);
      });
    });
  });

  const voiceBtn = document.getElementById('voice-btn');
  const voiceStatus = document.getElementById('voice-status');
  voiceBtn.addEventListener('click', function () {
    voiceStatus.hidden = !voiceStatus.hidden;
  });
})();
