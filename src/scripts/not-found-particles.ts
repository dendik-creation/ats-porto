const particleCount = 5200;
const wakeSize = 5;
const introDuration = 1.65;

const vertex = `
attribute vec4 aPoint;
uniform vec2 uView;
uniform vec2 uGlyph;
uniform float uRatio;
uniform float uTime;
uniform vec4 uWake[${wakeSize}];
varying float vAlpha;
varying float vTone;

void main() {
  vec2 home = uView * 0.5 + aPoint.xy * uGlyph;
  float delay = (aPoint.x + 0.5) * 0.36 + aPoint.w * 0.24;
  float arrive = smoothstep(delay, delay + 1.05, uTime);
  float spin = aPoint.z * 6.283185 + (1.0 - arrive) * 1.1;
  float scatter = min(uView.x, uView.y) * (0.2 + aPoint.w * 0.83);
  vec2 point = home + vec2(cos(spin) * 1.4, sin(spin)) * scatter * (1.0 - arrive);
  float reach = clamp(uView.y * 0.32, 48.0, 96.0);

  for (int i = 0; i < ${wakeSize}; i++) {
    vec4 wake = uWake[i];
    vec2 delta = home - wake.xy;
    float local = exp(-dot(delta, delta) / (reach * reach));
    vec2 curl = vec2(-delta.y, delta.x) * (wake.z / reach) * 0.42;
    point += (wake.zw + curl) * local;
  }

  vec2 clip = point / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  float size = mix(1.4, 3.2, aPoint.z * aPoint.z);
  gl_PointSize = max(1.0, size * uRatio * min(1.0, uView.x / 420.0));
  vAlpha = smoothstep(0.0, 0.42, arrive) * (0.62 + aPoint.w * 0.36);
  vAlpha *= 1.0 - smoothstep(0.08, 0.5, aPoint.y) * 0.34;
  vTone = pow(aPoint.z, 2.5);
}`;

const fragment = `
precision mediump float;
uniform vec3 uColor;
uniform vec3 uLift;
varying float vAlpha;
varying float vTone;

void main() {
  float radius = length(gl_PointCoord - 0.5) * 2.0;
  float alpha = (1.0 - smoothstep(0.32, 1.0, radius)) * vAlpha;
  gl_FragColor = vec4(mix(uColor, uLift, vTone) * alpha, alpha);
}`;

function sampleGlyph(fontFamily: string) {
  const board = document.createElement('canvas');
  board.width = 608;
  board.height = 280;
  const pen = board.getContext('2d', { willReadFrequently: true });
  if (!pen) return;

  pen.font = `650 248px ${fontFamily}`;
  pen.textAlign = 'center';
  const metrics = pen.measureText('404');
  const baseline = (board.height + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;
  pen.fillText('404', board.width / 2, baseline);
  pen.lineJoin = 'round';
  pen.lineWidth = 6;
  pen.strokeText('404', board.width / 2, baseline);

  const pixels = pen.getImageData(0, 0, board.width, board.height).data;
  const filled: number[] = [];
  let left = board.width;
  let right = 0;
  let top = board.height;
  let bottom = 0;

  for (let y = 0; y < board.height; y++) {
    for (let x = 0; x < board.width; x++) {
      const index = y * board.width + x;
      if (pixels[index * 4 + 3] < 128) continue;
      filled.push(index);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (!filled.length) return;

  const width = right - left + 1;
  const height = bottom - top + 1;
  const points = new Float32Array(particleCount * 4);
  for (let i = 0; i < particleCount; i++) {
    const pixel = filled[Math.floor(Math.random() * filled.length)];
    points[i * 4] = (pixel % board.width - left + Math.random()) / width - 0.5;
    points[i * 4 + 1] = (Math.floor(pixel / board.width) - top + Math.random()) / height - 0.5;
    points[i * 4 + 2] = Math.random();
    points[i * 4 + 3] = Math.random();
  }
  return { points, aspect: width / height };
}

function createRenderer(gl: WebGLRenderingContext, glyph: NonNullable<ReturnType<typeof sampleGlyph>>) {
  const { canvas } = gl;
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
  const buffer = gl.getProgramParameter(program, gl.LINK_STATUS) ? gl.createBuffer() : null;
  if (!buffer) {
    gl.deleteProgram(program);
    return;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, glyph.points, gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, 'aPoint');
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const view = gl.getUniformLocation(program, 'uView');
  const size = gl.getUniformLocation(program, 'uGlyph');
  const ratio = gl.getUniformLocation(program, 'uRatio');
  const time = gl.getUniformLocation(program, 'uTime');
  const wakeLocation = gl.getUniformLocation(program, 'uWake[0]');
  const ink = gl.getUniformLocation(program, 'uColor');
  const lift = gl.getUniformLocation(program, 'uLift');

  return {
    resize(width: number, height: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const glyphWidth = Math.min(width * 0.9, height * 0.79 * glyph.aspect);
      gl.uniform2f(view, width, height);
      gl.uniform2f(size, glyphWidth, glyphWidth / glyph.aspect);
      gl.uniform1f(ratio, dpr);
    },
    setColor(color: number[], dark: boolean) {
      gl.uniform3fv(ink, color);
      gl.uniform3fv(lift, color.map(channel => dark ? channel + (1 - channel) * 0.53 : channel * 0.72));
    },
    draw(elapsed: number, wake: Float32Array) {
      gl.uniform1f(time, elapsed);
      gl.uniform4fv(wakeLocation, wake);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, particleCount);
    },
    dispose() {
      gl.useProgram(null);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export function mountNotFoundParticles(stage: HTMLElement, canvas: HTMLCanvasElement, code: HTMLElement) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const theme = matchMedia('(prefers-color-scheme: dark)');
  const events = new AbortController();
  const { signal } = events;
  const wake = new Float32Array(wakeSize * 4);
  let renderer: ReturnType<typeof createRenderer>;
  let glyph: ReturnType<typeof sampleGlyph>;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let wakeIndex = 0;
  let visible = false;
  let fontReady = false;
  let unavailable = false;
  let needsResize = true;
  let needsColor = true;
  let pointer: PointerEvent | undefined;
  let previous: { x: number; y: number; time: number } | undefined;

  function render(now: number) {
    frame = 0;
    if (!renderer) return;
    if (last && now - last < 1000 / 60 - 1) {
      schedule();
      return;
    }
    const dt = last ? (now - last) / 1000 : 1 / 60;
    last = now;
    elapsed = Math.min(introDuration, elapsed + dt);

    if (needsResize) {
      renderer.resize(Math.max(1, stage.clientWidth), Math.max(1, stage.clientHeight));
      wake.fill(0);
      previous = undefined;
      needsResize = false;
    }
    if (needsColor) {
      const channels = getComputedStyle(code).color.match(/[0-9.]+/g)?.slice(0, 3);
      const dark = document.documentElement.dataset.theme ?? (theme.matches ? 'dark' : 'light');
      renderer.setColor(channels?.map(value => Number(value) / 255) ?? [0.24, 0.49, 1], dark === 'dark');
      needsColor = false;
    }

    if (pointer) {
      const bounds = stage.getBoundingClientRect();
      const x = pointer.clientX - bounds.left;
      const y = pointer.clientY - bounds.top;
      const recent = previous && pointer.timeStamp - previous.time < 120 ? previous : undefined;
      const dx = recent ? x - recent.x : 4;
      const dy = recent ? y - recent.y : 2;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.5) {
        const strength = Math.min(36, 8 + distance * 1.8);
        wake.set([x, y, dx / distance * strength, dy / distance * strength], wakeIndex * 4);
        wakeIndex = (wakeIndex + 1) % wakeSize;
      }
      previous = { x, y, time: pointer.timeStamp };
      pointer = undefined;
    }

    const decay = Math.exp(-dt * 6);
    let stirred = false;
    for (let i = 0; i < wake.length; i += 4) {
      wake[i + 2] *= decay;
      wake[i + 3] *= decay;
      if (Math.hypot(wake[i + 2], wake[i + 3]) >= 0.4) stirred = true;
      else wake[i + 2] = wake[i + 3] = 0;
    }
    renderer.draw(elapsed, wake);
    if (!stage.hasAttribute('data-ready')) stage.setAttribute('data-ready', '');
    if (elapsed < introDuration || stirred) schedule();
    else last = 0;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    pointer = previous = undefined;
    wake.fill(0);
  }

  function sync() {
    if (motion.matches || unavailable) stage.removeAttribute('data-ready');
    if (!visible || document.hidden || motion.matches || unavailable || !fontReady) {
      stop();
      return;
    }
    if (!renderer) {
      const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
      if (gl) {
        glyph ??= sampleGlyph(getComputedStyle(code).fontFamily);
        if (glyph) renderer = createRenderer(gl, glyph);
      }
      if (!renderer) {
        unavailable = true;
        return;
      }
      needsResize = needsColor = true;
    }
    schedule();
  }

  function refreshColor() {
    needsColor = true;
    sync();
  }

  const resize = new ResizeObserver(() => {
    needsResize = true;
    sync();
  });
  resize.observe(stage);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  intersection.observe(stage);
  const appearance = new MutationObserver(refreshColor);
  appearance.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  stage.addEventListener('pointermove', (event) => {
    if (!renderer || motion.matches || event.pointerType === 'touch') return;
    pointer = event;
    sync();
  }, { passive: true, signal });
  stage.addEventListener('pointerleave', () => { pointer = previous = undefined; }, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', sync, { signal });
  theme.addEventListener('change', refreshColor, { signal });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    renderer = undefined;
    unavailable = true;
    sync();
  }, { signal });
  canvas.addEventListener('webglcontextrestored', () => {
    unavailable = false;
    sync();
  }, { signal });

  void document.fonts.ready.then(() => {
    if (signal.aborted) return;
    fontReady = true;
    sync();
  });

  return () => {
    stop();
    events.abort();
    resize.disconnect();
    intersection.disconnect();
    appearance.disconnect();
    renderer?.dispose();
    stage.removeAttribute('data-ready');
  };
}
