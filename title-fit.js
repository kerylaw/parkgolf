(() => {
  const mobile = window.matchMedia('(max-width: 850px)');
  const titles = document.querySelectorAll('header.sub h1');
  function fitTitles() {
    titles.forEach(title => {
      title.style.fontSize = '';
      if (!mobile.matches) return;
      const width = title.clientWidth;
      const size = parseFloat(getComputedStyle(title).fontSize);
      if (width && title.scrollWidth > width) {
        title.style.fontSize = (size * width / title.scrollWidth * 0.97) + 'px';
      }
    });
  }
  window.addEventListener('resize', fitTitles);
  if (document.fonts) document.fonts.ready.then(fitTitles);
  fitTitles();
})();
