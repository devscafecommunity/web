import { canvasSize, parseColor, variantIndex } from './dither';
import { FRAGMENT_SHADER, VERTEX_SHADER } from './shader';

const FRAME_INTERVAL_MS = 1000 / 30;

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('[dither] shader:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function link(gl: WebGLRenderingContext): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('[dither] program:', gl.getProgramInfoLog(program));
    return null;
  }
  return program;
}

/**
 * Liga um <canvas data-dither> ao shader. Sem WebGL o canvas fica vazio e o
 * padrão CSS do contentor (.dither) continua visível por trás.
 */
export function mountDither(canvas: HTMLCanvasElement): void {
  if (canvas.dataset['ditherMounted'] === 'true') return;
  canvas.dataset['ditherMounted'] = 'true';

  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const program = gl ? link(gl) : null;
  if (!gl || !program) return;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string): WebGLUniformLocation | null => gl.getUniformLocation(program, name);
  const uRes = uniform('uRes');
  const uTime = uniform('uTime');
  const uMouse = uniform('uMouse');
  const uInk = uniform('uInk');
  const uWind = uniform('uWind');

  gl.uniform1f(uniform('uVariant'), variantIndex(canvas.dataset['variant']));
  gl.uniform1f(uniform('uSeed'), Number(canvas.dataset['seed'] ?? '0') || 0);

  const pixelSize = Number(canvas.dataset['pixel'] ?? '4') || 4;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mouse = { x: 0.5, y: 0.45, targetX: 0.5, targetY: 0.45 };
  // Vento criado pelo movimento do ponteiro; decai sozinho.
  const wind = { x: 0, y: 0 };
  let visible = false;
  let frame = 0;
  let last = 0;
  // Tempo fixo quando o movimento está reduzido: a imagem fica estática.
  const stillTime = Number(canvas.dataset['still'] ?? '12') || 12;

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect();
    const size = canvasSize(rect.width, rect.height, pixelSize);
    if (canvas.width !== size.width || canvas.height !== size.height) {
      canvas.width = size.width;
      canvas.height = size.height;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    const ink = parseColor(getComputedStyle(canvas).color);
    gl.uniform3f(uInk, ink[0], ink[1], ink[2]);
  };

  const draw = (seconds: number): void => {
    mouse.x += (mouse.targetX - mouse.x) * 0.06;
    mouse.y += (mouse.targetY - mouse.y) * 0.06;
    gl.uniform1f(uTime, seconds);
    wind.x *= 0.95;
    wind.y *= 0.95;
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform2f(uWind, wind.x, wind.y);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const loop = (now: number): void => {
    frame = 0;
    if (!visible || document.hidden || reducedMotion.matches) return;
    if (now - last >= FRAME_INTERVAL_MS) {
      last = now;
      draw(now / 1000);
    }
    frame = requestAnimationFrame(loop);
  };

  const start = (): void => {
    if (reducedMotion.matches) {
      draw(stillTime);
      return;
    }
    if (frame === 0 && visible && !document.hidden) frame = requestAnimationFrame(loop);
  };

  new ResizeObserver(() => {
    resize();
    draw(reducedMotion.matches ? stillTime : performance.now() / 1000);
  }).observe(canvas);

  new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    start();
  }).observe(canvas);

  document.addEventListener('visibilitychange', start);
  reducedMotion.addEventListener('change', start);

  window.addEventListener(
    'pointermove',
    (event) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = (event.clientX - rect.left) / rect.width;
      const y = 1 - (event.clientY - rect.top) / rect.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (inside) {
        wind.x = Math.max(-0.3, Math.min(0.3, wind.x + (x - mouse.targetX) * 1.5));
        wind.y = Math.max(-0.3, Math.min(0.3, wind.y + (y - mouse.targetY) * 1.5));
      }
      mouse.targetX = x;
      mouse.targetY = y;
    },
    { passive: true },
  );

  resize();
  draw(stillTime);
  canvas.dataset['ditherReady'] = 'true';
}

export function mountAllDithers(root: ParentNode = document): void {
  root.querySelectorAll<HTMLCanvasElement>('canvas[data-dither]').forEach(mountDither);
}
