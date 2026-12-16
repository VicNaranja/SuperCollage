// Dibuja la regla y muestra las medidas; se recalcula al cambiar de tamaño (solo pinta texto, no cambia el diseño)
(() => {
  const body = document.body;
  for (let y = 0; y <= 150; y += 10) {
    body.insertAdjacentHTML('beforeend', `<div class="mark" style="top:${y}px"><span>${y}</span></div>`);
  }
  [66, 78, 90, 102, 114, 126].forEach((y, i) => body.insertAdjacentHTML('beforeend',
    `<div class="pill${i % 2 ? ' c' : ''}" style="top:${y - 11}px">${y} pt</div>`));
  body.insertAdjacentHTML('beforeend', '<div id="info"></div><div id="bottom">borde inferior de la página</div><div id="probe"></div>');
  const unit = u => { const d = document.createElement('div'); d.style.cssText = `position:absolute;width:0;visibility:hidden;height:100${u}`;
    body.appendChild(d); const h = d.offsetHeight; d.remove(); return h; };
  const m = document.querySelector('meta[name=apple-mobile-web-app-status-bar-style]');
  const man = document.querySelector('link[rel=manifest]');
  function show() {
    const p = getComputedStyle(document.getElementById('probe'));
    document.getElementById('info').innerHTML = `<b>${document.title}</b>` +
      `etiqueta barra: ${m ? m.content : 'ninguna'}\nmanifiesto: ${man ? 'sí' : 'no'}\n` +
      `app de inicio: ${navigator.standalone ? 'sí' : 'no'} · display-mode standalone: ${matchMedia('(display-mode: standalone)').matches ? 'sí' : 'no'}\n\n` +
      `zona segura arriba: ${p.paddingTop}  abajo: ${p.paddingBottom}\n` +
      `ventana: ${innerWidth}×${innerHeight}\npantalla: ${screen.width}×${screen.height}\n` +
      `vh ${unit('vh')} · lvh ${unit('lvh')} · dvh ${unit('dvh')} · svh ${unit('svh')}\n` +
      `html: ${Math.round(document.documentElement.getBoundingClientRect().height)} · cuerpo: ${Math.round(body.getBoundingClientRect().bottom)}\n\n` +
      `Arriba: hasta qué marca se ven borrosas las pastillas.\nAbajo: si se ve amarillo bajo la barra roja, hay hueco.`;
  }
  show(); [300, 1000, 2500].forEach(ms => setTimeout(show, ms));
  addEventListener('resize', show);
})();
