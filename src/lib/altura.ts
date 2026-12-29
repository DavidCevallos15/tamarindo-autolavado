/**
 * Alto de pantalla estable para la escena anclada.
 * En iPhone la barra del navegador aparece y desaparece al bajar; con `svh`, en Chrome de iOS la página
 * cambia de alto y el scroll salta. Se guarda el alto menor visto en `--h` y solo se rehace si cambia el ancho.
 */
export function fijarAltura() {
  const raiz = document.documentElement
  const tactil = matchMedia('(pointer: coarse)').matches
  let ancho = 0
  let alto = 0
  const medir = () => {
    const h = window.innerHeight
    if (!tactil || window.innerWidth !== ancho) {
      ancho = window.innerWidth
      alto = h
    } else if (h < alto && h > alto * 0.8) {
      alto = h // una caída mayor es el teclado
    }
    raiz.style.setProperty('--h', `${alto}px`)
    raiz.toggleAttribute('data-bajo', alto <= 700)
  }
  medir()
  window.addEventListener('resize', medir)
}
