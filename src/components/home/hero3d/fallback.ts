// The hero without the 3D scene (no WebGL, or it did not load): the still keychain swings about its eyelet and the still
// phone's screen plays the conversation. No three.js in this chunk.
import { mountFlat, type FlatHandle } from "./flat";
import { mountSwing } from "./swing";
import { listeners } from "./events";

export type FallbackHandle = { start(): void; stop(): void; dispose(): void };

export function mountFallback({
  art,
  base,
  signal,
  phone = false,
  keys: withKeys = false,
}: {
  art: HTMLElement;
  base: string;
  signal?: AbortSignal;
  /** The phone layout: the page's scroll plays the screen's conversation (flat.ts). */
  phone?: boolean;
  /** With phone: the board's still with its keychain, the screen scrolling by itself (flat.ts). */
  keys?: boolean;
}): FallbackHandle {
  // the phone layout's own phone stands alone; with keys it keeps its keychain
  const keys = phone && !withKeys ? null : art.querySelector<HTMLElement>(".kc-keys");
  const swing = keys ? mountSwing(art, keys, phone) : null;
  let flat: FlatHandle | null = null, running = false, disposed = false, cursor = "";
  mountFlat({ art, base, signal, phone, keys: withKeys }).then((f) => {
    if (!f) return;
    if (disposed) return f.dispose();
    flat = f;
    if (running) f.show();
  });
  // one cursor for both: the screen's grab wins over the keychain's pointer where they overlap
  const { on, off } = listeners();
  const setCursor = (want: string) => {
    if (want === cursor) return;
    cursor = want;
    art.style.cursor = want;
  };
  const pointer = (e: PointerEvent) => {
    if (!running) return;
    setCursor(flat?.dragging() ? "grabbing" : flat?.over(e.clientX, e.clientY) ? "grab" : swing?.over(e.clientX, e.clientY) ? "pointer" : "");
  };
  on(window, "pointermove", pointer, { passive: true });
  on(window, "pointerup", pointer, { passive: true });

  function stop() {
    running = false;
    swing?.stop();
    flat?.hide();
    setCursor("");
  }
  return {
    start() {
      if (running || disposed) return;
      running = true;
      swing?.start();
      flat?.show();
    },
    stop,
    dispose() {
      if (disposed) return;
      stop();
      disposed = true;
      off();
      swing?.dispose();
      flat?.dispose();
    },
  };
}
