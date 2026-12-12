/** The board's fixed spaces between blocks (h: a column's, w: a row's). The phone layout scales them with --gap-k. */
export default function Gap({ h, w }: { h?: number; w?: number }) {
  return <span aria-hidden="true" className={h != null ? "gap-v" : "gap-h"} style={{ "--g": `${h ?? w}px` } as React.CSSProperties} />;
}
