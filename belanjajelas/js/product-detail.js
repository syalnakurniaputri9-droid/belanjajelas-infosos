/* Detail produk: pilih ukuran kemasan dan tombol "Bacakan Info Produk" */
(function () {
  const priceEl = document.getElementById('detail-price');
  const ctaEl = document.getElementById('cta-text');
  const variantBtns = document.querySelectorAll('.variant-btn');
  variantBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      variantBtns.forEach(b => {
        b.classList.remove('bg-light-surface-container-low', 'border-2', 'border-light-primary');
        b.classList.add('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant');
      });
      btn.classList.add('bg-light-surface-container-low', 'border-2', 'border-light-primary');
      btn.classList.remove('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant');
      const p = btn.getAttribute('data-price');
      priceEl.textContent = p;
      ctaEl.textContent = 'Lanjut ke Checkout (' + p + ')';
    });
  });

  const speakBtn = document.getElementById('speak-btn');
  const speakLabel = document.getElementById('speak-label');
  const speakFeedback = document.getElementById('speak-feedback');
  let speaking = false;
  speakBtn.addEventListener('click', function () {
    speaking = !speaking;
    speakFeedback.hidden = !speaking;
    speakLabel.textContent = speaking ? 'Hentikan Pembacaan' : 'Bacakan Info Produk';
    try {
      if (speaking && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(window.ringkas());
        u.lang = 'id-ID';
        window.speechSynthesis.speak(u);
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  });
})();
