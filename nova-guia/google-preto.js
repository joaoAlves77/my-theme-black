// Deixa preto puro o fundo escuro padrão do Google nos resultados de pesquisa
(() => {
  let base = null;
  const dark = (c) => {
    const m = c.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
    if (!m) return false;
    const [r, g, b] = m.slice(1).map(Number);
    return r + g + b > 0 && r < 60 && g < 60 && b < 60;
  };
  const detect = () => {
    // a cor escura mais usada nos blocos da página é o fundo do Google
    const counts = {};
    document.querySelectorAll("body, body *").forEach((el) => {
      const c = getComputedStyle(el).backgroundColor;
      if (dark(c)) counts[c] = (counts[c] || 0) + 1;
    });
    // fundo do próprio body/html antes do nosso CSS
    return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] || null;
  };
  const paint = () => {
    if (!base) base = detect();
    if (!base) return;
    document.querySelectorAll("body *").forEach((el) => {
      if (getComputedStyle(el).backgroundColor === base) {
        el.style.setProperty("background-color", "#000", "important");
      }
    });
  };
  const start = () => {
    paint();
    let t;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(paint, 150); })
      .observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
