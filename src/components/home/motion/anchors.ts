// The menu's links (the lab's live.js anchors()). A link lands with what it names in view: the target's box less its padding,
// centred between the fixed top pills (24 px under them, at least a tenth of the window) and the window's foot; a box too tall
// for that starts right under the pills. It glides there (an ease in and out, 0.45 to 1.1 s by the distance), and any wheel,
// touch or key on the way hands the page back. Reduce Motion jumps. Also for an address with a hash, and back and forward.

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function homeAnchors() {
  const D = document;
  const R = D.documentElement;
  const calm = () => R.classList.contains("motion-still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const where = (id: string) => {
    if (id === "top") return 0;
    const t = id ? D.getElementById(id) : null;
    if (!t) return null;
    const bar = D.querySelector(".vpill-left");
    const vh = innerHeight;
    const under = bar ? bar.getBoundingClientRect().bottom + 24 : 0;
    const top = Math.round(Math.max(vh * 0.1, under));
    const room = vh - top - 72;
    const r = t.getBoundingClientRect();
    const k = r.width / (t.offsetWidth || 1);
    const cs = getComputedStyle(t);
    const pt = parseFloat(cs.paddingTop) * k;
    const h = r.height - pt - parseFloat(cs.paddingBottom) * k;
    const at = h > room ? top : top + (room - h) / 2;
    return Math.max(0, Math.min(R.scrollHeight - vh, Math.round(scrollY + r.top + pt - at)));
  };
  let glide = 0;
  const stop = () => {
    if (glide) {
      cancelAnimationFrame(glide);
      glide = 0;
    }
  };
  const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const land = (id: string, jump = false) => {
    const y = where(id);
    if (y == null) return false;
    stop();
    const y0 = scrollY;
    const d = y - y0;
    if (jump || calm() || Math.abs(d) < 2) {
      scrollTo(scrollX, y);
      return true;
    }
    const ms = clamp(450 + Math.abs(d) * 0.09, 450, 1100);
    const t0 = performance.now();
    const step = (now: number) => {
      const p = clamp((now - t0) / ms, 0, 1);
      scrollTo(scrollX, Math.round(y0 + d * ease(p)));
      if (p < 1) {
        glide = requestAnimationFrame(step);
        return;
      }
      glide = 0;
      const again = where(id);
      if (again != null && Math.abs(again - scrollY) > 2) scrollTo(scrollX, again);
    };
    glide = requestAnimationFrame(step);
    return true;
  };
  const onClick = (e: MouseEvent) => {
    const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]') : null;
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const href = a.getAttribute("href") ?? "";
    const id = decodeURIComponent(href.slice(href.indexOf("#") + 1));
    if (!land(id)) return;
    e.preventDefault();
    if (location.hash !== `#${id}`) history.pushState(null, "", id === "top" ? location.pathname + location.search : `#${id}`);
  };
  const onPop = () => void land(decodeURIComponent(location.hash.slice(1)) || "top");
  const stops = ["wheel", "touchstart", "keydown", "mousedown"] as const;
  stops.forEach((t) => addEventListener(t, stop, { passive: true }));
  D.addEventListener("click", onClick);
  addEventListener("popstate", onPop);
  const first = decodeURIComponent(location.hash.slice(1));
  let cancelled = false;
  if (first && first !== "still") {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    void Promise.race([D.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(() =>
      requestAnimationFrame(() => {
        if (!cancelled) land(first, true);
      }),
    );
  }
  return () => {
    cancelled = true;
    stop();
    stops.forEach((t) => removeEventListener(t, stop));
    D.removeEventListener("click", onClick);
    removeEventListener("popstate", onPop);
  };
}
