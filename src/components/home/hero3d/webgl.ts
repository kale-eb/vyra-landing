/** An offscreen probe, so a page without WebGL is told quietly (three.js would log an error). Free of three.js. */
export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    const g = c.getContext("webgl2") || c.getContext("webgl");
    if (!g) return false;
    g.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}
