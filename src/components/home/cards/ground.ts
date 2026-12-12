/**
 * The cards' ground: the lab's fine ordered dither (cards/grounds.js, mode "dither": an 8 by 8 Bayer screen in 3 px cells) on
 * one WebGL canvas behind the card. Two tones, the card's pale tint and its ink mixed toward the tint; the ink pools at one
 * corner (hot, 0..1 from the top left), drifts a little over time and gathers under the pointer.
 */
export interface GroundSpec {
  tint: string;
  ink: string;
  /** how far the ink is mixed from the tint toward its full colour (0..1) */
  mix: number;
  /** how far across the card the ink reaches */
  reach: number;
  hot: readonly [number, number];
  /** the stage's size in px */
  width: number;
  height: number;
}

export interface Ground {
  /** Draws the ground at seconds on the card's clock. */
  draw: (seconds: number) => void;
  /** Removes the canvas and frees its context. */
  dispose: () => void;
}

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;
uniform vec2 R; uniform float T; uniform vec3 A; uniform vec3 B; uniform vec2 HOT; uniform float D; uniform float RE; uniform vec2 MS;
float bayer2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float bayer4(vec2 a){return bayer2(.5*a)*.25+bayer2(a);}
float bayer8(vec2 a){return bayer4(.5*a)*.25+bayer2(a);}
void main(){
 vec2 fc=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/D; vec2 res=R/D; vec2 uv=fc/res;
 float asp=res.x/res.y; vec2 hot=HOT+vec2(.012*sin(T*.21),.012*cos(T*.17));
 float d=length((uv-hot)*vec2(asp,1.));
 float f=pow(clamp(1.-d/(1.18*RE),0.,1.),1.35);
 if(MS.x>=0.){f=max(f,.9*smoothstep(170.,0.,distance(fc,MS)));}
 float a=step(bayer8(floor(fc/3.))+.004,f*.72);
 gl_FragColor=vec4(mix(A,B,a),1.);
}`;

const rgb = (hex: string): [number, number, number] => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];

/**
 * Puts the ground's canvas at the back of card (with className) and follows the pointer over the card. Returns null where
 * WebGL is unavailable: the card's own tint shows instead.
 */
export function mountGround(card: HTMLElement, className: string, spec: GroundSpec): Ground | null {
  const canvas = document.createElement("canvas");
  canvas.className = className;
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, VS), fs = compile(gl.FRAGMENT_SHADER, FS), pg = gl.createProgram();
  if (!vs || !fs || !pg) return null;
  gl.attachShader(pg, vs);
  gl.attachShader(pg, fs);
  gl.linkProgram(pg);
  if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return null;
  gl.useProgram(pg);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pg, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const dpr = Math.max(1, Math.round(Math.min(3, window.devicePixelRatio || 1)));
  canvas.width = spec.width * dpr;
  canvas.height = spec.height * dpr;
  gl.viewport(0, 0, canvas.width, canvas.height);

  const tint = rgb(spec.tint), full = rgb(spec.ink);
  const ink = tint.map((t, i) => t + (full[i] - t) * spec.mix);
  const u = (name: string) => gl.getUniformLocation(pg, name);
  gl.uniform2f(u("R"), canvas.width, canvas.height);
  gl.uniform1f(u("D"), dpr);
  gl.uniform1f(u("RE"), spec.reach);
  gl.uniform3fv(u("A"), tint);
  gl.uniform3fv(u("B"), ink);
  gl.uniform2f(u("HOT"), spec.hot[0], spec.hot[1]);
  const uT = u("T"), uMS = u("MS");
  card.prepend(canvas);

  let pointer: [number, number] = [-1, -1];
  let lost = false;
  const onMove = (e: PointerEvent) => {
    const r = card.getBoundingClientRect();
    if (!r.width) return;
    const k = spec.width / r.width;
    pointer = [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
  };
  const onLeave = () => {
    pointer = [-1, -1];
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    lost = true;
  };
  card.addEventListener("pointermove", onMove);
  card.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("webglcontextlost", onLost);

  return {
    draw(seconds) {
      if (lost) return;
      gl.uniform1f(uT, seconds);
      gl.uniform2f(uMS, pointer[0], pointer[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteBuffer(buf);
      gl.deleteProgram(pg);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    },
  };
}
