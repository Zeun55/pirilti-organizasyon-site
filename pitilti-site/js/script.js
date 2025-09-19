document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');  // sayfa açıldığında animasyon başlasın

  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href.startsWith('http') && !href.startsWith('#') && href !== '') {
        e.preventDefault();  // linkin normal çalışmasını durdur
        document.body.classList.remove('loaded');  // kapanış animasyonu
        setTimeout(() => {
          window.location.href = href;  // 500ms sonra sayfaya git
        }, 500);
      }
    });
  });
});
