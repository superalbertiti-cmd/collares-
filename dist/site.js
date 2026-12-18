/* ULLAN GPS · selector "¿Cuál te conviene?" */
(() => {
  const buttons = [...document.querySelectorAll('[data-choose]')];
  const cards = [...document.querySelectorAll('[data-card]')];
  const result = document.querySelector('.u-chooser-result');
  if (!buttons.length) return;
  const text = {
    mobile: 'Con cobertura, el 4G es lo más sencillo: pones el collar y listo.',
    antenna: 'Sin cobertura, la versión con antena: una antena en tu finca a la que se conectan los collares.'
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    const pick = b.dataset.choose;
    buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    cards.forEach((c) => c.classList.toggle('is-recommended', c.dataset.card === pick));
    result.textContent = text[pick];
    const seg = document.querySelector(`.calc-seg [data-m="${pick}"]`);
    if (seg && seg.getAttribute('aria-pressed') !== 'true') seg.click();
  }));
})();
