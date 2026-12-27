// Adapted from the supplied Frost Gradient shader for the Hero's Ash palette.
const vertex = `#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
out vec4 outColor;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec3 uMouse;
uniform float uChatFlow;

const vec3 absorption = vec3(1.0, 0.92, 0.79);
const vec3 snowLight = vec3(0.86, 0.9, 0.97);
const float angle = radians(-18.0);
const float drift = 0.5;

float hash(uvec3 v) {
  uint h = v.x * 1664525u + v.y * 1013904223u + v.z * 2654435761u;
  h ^= h >> 16;
  h *= 0x7feb352du;
  h ^= h >> 15;
  h *= 0x846ca68bu;
  h ^= h >> 16;
  return float(h) / 4294967295.0;
}

float waves(vec2 q, float t) {
  float a = sin(q.x * 1.9 + t * 0.23 + 1.3 * sin(q.y * 1.4 - t * 0.19));
  float b = sin(q.x * 3.1 - t * 0.31 + 1.7 * sin(q.y * 2.3 + t * 0.13) + 2.0);
  float c = sin(q.y * 4.3 + t * 0.4 + q.x * 1.1);
  return a * 0.55 + b * 0.3 + c * 0.15;
}

vec2 glints(vec2 css, vec2 pointer) {
  vec2 total = vec2(0.0);
  float t = uTime * 0.85;
  vec2 sway = 0.95 * vec2(sin(t * 0.61 + 1.7), cos(t * 0.47))
    + 0.5 * vec2(sin(t * 1.13 + 4.0), cos(t * 0.83 + 2.0));

  for (int layer = 0; layer < 2; layer++) {
    float cell = (layer == 0 ? 19.0 : 41.0) / sqrt(0.6);
    vec2 grid = css / cell + float(layer) * 37.7;
    vec2 id = floor(grid);
    uvec3 key = uvec3(uint(int(id.x) + 65536), uint(int(id.y) + 65536), uint(layer));
    vec2 place = vec2(hash(key), hash(key + uvec3(31u, 57u, 113u)));
    vec2 lean = vec2(hash(key + uvec3(977u, 131u, 7u)), hash(key + uvec3(211u, 19u, 401u)));
    float pick = hash(key + uvec3(5u, 91u, 211u));
    vec2 spot = 0.22 + 0.56 * place;
    vec2 centre = (id - float(layer) * 37.7 + spot) * cell;
    vec2 toPointer = (pointer - centre) / 180.0;
    float near = exp(-dot(toPointer, toPointer)) * uMouse.z;
    vec3 normal = normalize(vec3((lean - 0.5) * 2.4, 1.0));
    vec3 light = normalize(vec3(sway + toPointer * 2.4 * near, 1.0));
    float glint = pow(max(dot(normal, light), 0.0), 260.0);
    float speck = step(0.84, pick) * 0.06;
    float size = 0.95 * (0.55 + 0.9 * pick) * (layer == 0 ? 1.0 : 1.5);
    float away = length((fract(grid) - spot) * cell);
    float core = exp(-away * away / (size * size * 0.55));
    float halo = exp(-away / (size * 1.5)) * 0.16;
    total += vec2(core * (glint + speck), halo * glint * glint) * (1.0 + near * 0.6);
  }
  return total;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 st = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 axis = vec2(sin(angle), cos(angle));
  vec2 side = vec2(axis.y, -axis.x);
  float extent = abs(axis.x) * aspect + abs(axis.y);
  float along = dot(st, axis);
  float t = uTime * 0.7;
  float d = 0.5 - along / extent;

  vec2 q = vec2(dot(st, side), along) * 0.95;
  d += drift * 0.11 * waves(q, t);
  d += uChatFlow * 0.13 * sin(st.x * 3.2 - t * 2.8 + 0.7 * sin(st.x * 1.7 + t));
  float glow = 1.0 + drift * 0.16 * waves(q * 0.6 + 3.1, t * 0.8);
  vec2 toMouse = st - uMouse.xy;
  d -= exp(-dot(toMouse, toMouse) / 0.1) * uMouse.z * 0.11;

  float x = d - 0.04;
  x = (pow(max(x, 0.0), 1.25) - max(-x, 0.0)) * 11.5;
  vec3 light = snowLight * 3.2 * glow * exp(-absorption * max(x, -5.0));
  light += snowLight * 0.008 * exp(-absorption * 1.6);

  vec2 spark = glints(frag / uDpr, (uMouse.xy * uRes.y + 0.5 * uRes) / uDpr);
  light += snowLight * spark.x * 3.2;
  light += snowLight * exp(-absorption * 0.5) * spark.y * 1.6;
  vec3 color = pow(1.0 - exp(-light), vec3(1.0 / 2.2));

  vec2 gp = frag / (1.3 * uDpr);
  uvec2 cell = uvec2(floor(gp));
  vec2 gf = fract(gp);
  uint seed = uint(mod(floor(uTime * 24.0), 4096.0));
  float low = mix(hash(uvec3(cell, seed)), hash(uvec3(cell + uvec2(1u, 0u), seed)), gf.x);
  float high = mix(hash(uvec3(cell + uvec2(0u, 1u), seed)), hash(uvec3(cell + uvec2(1u, 1u), seed)), gf.x);
  float grain = mix(low, high, gf.y) - 0.5;
  float luma = dot(color, vec3(0.299, 0.587, 0.114));
  color += grain * (0.3 + 0.7 * luma * (1.0 - luma) * 4.0) * 0.09;

  uvec3 fine = uvec3(uvec2(frag), 9173u);
  color += (hash(fine) + hash(fine + uvec3(13u, 71u, 3u)) - 1.0) / 255.0;
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;

function createRenderer(canvas: HTMLCanvasElement, chat: boolean) {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const program = gl.createProgram();
  if (!program) return;

  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      gl.deleteProgram(program);
      return;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }

  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  gl.uniform1f(gl.getUniformLocation(program, 'uChatFlow'), Number(chat));

  const resolution = gl.getUniformLocation(program, 'uRes');
  const pixelRatio = gl.getUniformLocation(program, 'uDpr');
  const time = gl.getUniformLocation(program, 'uTime');
  const mouse = gl.getUniformLocation(program, 'uMouse');

  return {
    resize(width: number, height: number, dpr: number) {
      const w = Math.max(1, Math.round(width * dpr));
      const h = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(resolution, w, h);
      gl.uniform1f(pixelRatio, dpr);
    },
    draw(elapsed: number, x: number, y: number, strength: number) {
      gl.uniform1f(time, elapsed);
      gl.uniform3f(mouse, x * canvas.width / canvas.height, y, strength);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.useProgram(null);
      gl.deleteProgram(program);
    },
  };
}

export function mountFrostGradient(host: HTMLElement, canvas: HTMLCanvasElement) {
  const hero = host.dataset.placement === 'hero';
  const chat = host.dataset.placement === 'chat' ? host.closest<HTMLDialogElement>('dialog') : null;
  const direction = hero ? 1 : -1;
  const maxCanvasPixels = hero ? 420_000 : 240_000;
  const frameInterval = 1000 / 30;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const { signal } = events;
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, strength: 0, targetStrength: 0 };
  let renderer: ReturnType<typeof createRenderer>;
  let visible = false;
  let unavailable = false;
  let needsResize = true;
  let frame = 0;
  let last = 0;
  let elapsed = 0;

  function render(now: number) {
    frame = 0;
    if (!renderer) return;
    if (last && now - last < frameInterval - 1) {
      scheduleFrame();
      return;
    }

    if (needsResize) {
      const { clientWidth, clientHeight } = host;
      if (!clientWidth || !clientHeight) return pause();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(maxCanvasPixels / (clientWidth * clientHeight)));
      renderer.resize(clientWidth, clientHeight, dpr);
      needsResize = false;
    }

    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    elapsed += dt;
    const follow = 1 - Math.exp(-dt * 7);
    pointer.x += (pointer.targetX - pointer.x) * follow;
    pointer.y += (pointer.targetY - pointer.y) * follow;
    pointer.strength += (pointer.targetStrength - pointer.strength) * (1 - Math.exp(-dt * 4));
    if (!pointer.targetStrength && pointer.strength < 0.01) pointer.strength = 0;
    renderer.draw(elapsed, pointer.x, pointer.y, pointer.strength);
    if (!canvas.hasAttribute('data-ready')) canvas.setAttribute('data-ready', '');
    if (hero || chat?.hasAttribute('data-answering') || pointer.targetStrength || pointer.strength) scheduleFrame();
  }

  function scheduleFrame() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    pointer.targetStrength = pointer.strength = 0;
  }

  function syncPlayback() {
    if (motion.matches || unavailable) canvas.removeAttribute('data-ready');
    if (!visible || (chat && !chat.open) || document.hidden || motion.matches || unavailable) {
      pause();
      return;
    }

    if (!renderer) {
      renderer = createRenderer(canvas, Boolean(chat));
      if (!renderer) {
        unavailable = true;
        return;
      }
      needsResize = true;
    }
    scheduleFrame();
  }

  function requestResize() {
    needsResize = true;
    syncPlayback();
  }

  const sizeObserver = new ResizeObserver(requestResize);
  sizeObserver.observe(host);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  });
  intersection.observe(host);
  let chatState: MutationObserver | undefined;
  if (chat) {
    chatState = new MutationObserver(syncPlayback);
    chatState.observe(chat, { attributes: true, attributeFilter: ['open', 'data-answering'] });
  }

  host.addEventListener('pointermove', (event) => {
    if (!visible || !renderer || motion.matches || document.hidden || event.pointerType === 'touch') return;
    const bounds = host.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    pointer.targetX = direction * ((event.clientX - bounds.left) / bounds.width - 0.5);
    pointer.targetY = direction * (0.5 - (event.clientY - bounds.top) / bounds.height);
    if (!pointer.targetStrength) {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
    }
    pointer.targetStrength = 0.8;
    scheduleFrame();
  }, { passive: true, signal });
  host.addEventListener('pointerleave', () => { pointer.targetStrength = 0; }, { signal });
  document.addEventListener('visibilitychange', syncPlayback, { signal });
  window.addEventListener('resize', requestResize, { signal });
  motion.addEventListener('change', syncPlayback, { signal });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    renderer = undefined;
    unavailable = true;
    syncPlayback();
  }, { signal });
  canvas.addEventListener('webglcontextrestored', () => {
    unavailable = false;
    syncPlayback();
  }, { signal });

  return () => {
    pause();
    events.abort();
    intersection.disconnect();
    sizeObserver.disconnect();
    chatState?.disconnect();
    renderer?.destroy();
    canvas.removeAttribute('data-ready');
  };
}
