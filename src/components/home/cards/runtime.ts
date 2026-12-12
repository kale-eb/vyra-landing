/**
 * Resolves once the card's words can be set in Nunito and every picture in it is decoded, so the first frame it shows is
 * complete. A file that fails is let through: the card then shows without it.
 */
export async function whenDrawn(root: HTMLElement, family: string, weights: readonly number[]): Promise<void> {
  const fonts = weights.map((w) => document.fonts.load(`${w} 16px ${family}`));
  const pictures = Array.from(root.querySelectorAll("img"))
    .filter((img) => img.getAttribute("src"))
    .map((img) => img.decode());
  await Promise.allSettled([...fonts, ...pictures]);
}

/** Reports whether any part of el is in the viewport, now and on every change; returns the disconnect. */
export function watchOnScreen(el: Element, onChange: (onScreen: boolean) => void): () => void {
  const io = new IntersectionObserver((entries) => {
    const last = entries[entries.length - 1];
    if (last) onChange(last.isIntersecting);
  });
  io.observe(el);
  return () => io.disconnect();
}

/** The one element of a card marked data-part="name". */
export function part<E extends Element = HTMLElement>(root: ParentNode, name: string): E {
  const el = root.querySelector<E>(`[data-part="${name}"]`);
  if (!el) throw new Error(`live card: no ${name}`);
  return el;
}

/** Every element of a card marked data-part="name", in document order. */
export function parts<E extends Element = HTMLElement>(root: ParentNode, name: string): E[] {
  return Array.from(root.querySelectorAll<E>(`[data-part="${name}"]`));
}
