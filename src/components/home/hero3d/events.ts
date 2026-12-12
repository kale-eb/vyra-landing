/** Typed window/document listeners that come off together. */
export type Listen = {
  <K extends keyof WindowEventMap>(target: Window, type: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions): void;
  <K extends keyof DocumentEventMap>(target: Document, type: K, fn: (e: DocumentEventMap[K]) => void, o?: AddEventListenerOptions): void;
};

export function listeners() {
  const offs: (() => void)[] = [];
  const on = ((target: EventTarget, type: string, fn: EventListener, o?: AddEventListenerOptions) => {
    target.addEventListener(type, fn, o);
    offs.push(() => target.removeEventListener(type, fn, o));
  }) as Listen;
  return { on, off: () => offs.splice(0).forEach((f) => f()) };
}
