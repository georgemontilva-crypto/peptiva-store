/**
 * Bloqueo del scroll de la página mientras hay algo abierto encima (menú móvil, carrito, aviso de edad).
 *
 * `overflow: hidden` en <body> no sirve aquí: en iOS la página se sigue moviendo con el dedo y, como
 * <html> lleva `overflow-x: clip`, el body pasa a ser su propio contenedor y el header fijo (sticky) se
 * despega y se va con la página. En su lugar se fija el body en su sitio y, al soltar, se vuelve al
 * mismo punto. Admite varios bloqueos a la vez: la página se libera cuando se suelta el último.
 */
let locks = 0;
let savedY = 0;

export function lockScroll(): () => void {
  if (locks++ === 0) {
    savedY = window.scrollY;
    const s = document.body.style;
    s.position = "fixed";
    s.top = `-${savedY}px`;
    s.left = "0";
    s.right = "0";
    s.width = "100%";
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks > 0) return;
    const s = document.body.style;
    s.position = s.top = s.left = s.right = s.width = "";
    window.scrollTo({ top: savedY, behavior: "instant" });
  };
}
