/*
 * La portada: al marcar una tarea de la lista de ejemplo, su check vuela a la boca del cocodrilo.
 * Con todas hechas, «Cocodrilo lleno», como en la app. Sin JavaScript, la lista se ve igual y no pasa nada más.
 */
{
  const croc = document.querySelector('.cocodrilo');
  // Las frases están en el HTML, en el idioma de cada página
  const estado = document.querySelector('.estado');
  const vacio = estado.textContent;
  const casillas = [...document.querySelectorAll('.lista input')];
  const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

  const contar = () => {
    const hechas = casillas.filter((c) => c.checked).length;
    const lleno = hechas === casillas.length;
    croc.classList.toggle('lleno', lleno);
    if (lleno) estado.textContent = estado.dataset.lleno;
    else if (hechas === 0) estado.textContent = vacio;
    else estado.textContent = hechas === 1 ? estado.dataset.unBocado : estado.dataset.bocados.replace('#', hechas);
  };

  /** Punto de la boca en la pantalla: (70, 40) en las coordenadas del dibujo. */
  const boca = () => new DOMPoint(70, 40).matrixTransform(croc.getScreenCTM());

  const morder = () => {
    croc.classList.remove('muerde');
    croc.getBoundingClientRect(); // reinicia la animación si aún estaba mordiendo
    croc.classList.add('muerde');
  };

  const lanzar = async (casilla) => {
    const salida = casilla.nextElementSibling.getBoundingClientRect();
    const destino = boca();
    const check = document.createElement('span');
    check.className = 'bocado';
    check.style.left = `${salida.left + salida.width / 2}px`;
    check.style.top = `${salida.top + salida.height / 2}px`;
    document.body.append(check);
    const x = destino.x - salida.left - salida.width / 2;
    const y = destino.y - salida.top - salida.height / 2;
    croc.classList.add('abre');
    await check.animate([
      { transform: 'translate(-50%, -50%) scale(1)' },
      { transform: `translate(calc(-50% + ${x * 0.5}px), calc(-50% + ${Math.min(y, 0) - 60}px)) scale(1.7) rotate(-14deg)`, offset: 0.5 },
      { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(.9)` },
    ], { duration: 650, easing: 'ease-in-out' }).finished;
    check.remove();
    croc.classList.remove('abre');
    morder();
  };

  for (const casilla of casillas) {
    casilla.addEventListener('change', async () => {
      if (casilla.checked && !sinMovimiento.matches) await lanzar(casilla);
      contar();
    });
  }
  contar();
}
