/** Shaders WebGL1 das animações em dithering (preto e branco, 1 bit). */

export const VERTEX_SHADER = /* glsl */ `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uWind;
uniform vec3 uInk;
uniform float uVariant;
uniform float uSeed;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21) + uSeed);
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

// Limiar de Bayer 8x8 calculado sem textura.
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

// Uma chávena de café a fumegar em cima do balcão, com as luzes do café
// desfocadas ao fundo.
float cafe(vec2 uv, float aspect) {
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  vec2 m = vec2((uMouse.x - 0.5) * aspect, uMouse.y);
  float table = 0.31;
  float y0 = 0.225;
  float y1 = 0.61;

  // Luzes do café ao fundo.
  float lum = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = vec2((hash(vec2(fi, 1.7)) - 0.5) * aspect * 1.05, 0.52 + hash(vec2(fi, 9.1)) * 0.4);
    float r = 0.035 + hash(vec2(fi, 4.3)) * 0.05;
    float pulse = 0.8 + 0.2 * sin(uTime * 0.5 + fi * 2.1);
    lum = max(lum, (0.1 + 0.12 * hash(vec2(fi, 6.6))) * pulse * (1.0 - smoothstep(r * 0.7, r, length(p - c))));
  }
  vec2 gp = (p - vec2(0.0, 0.52)) * vec2(0.8, 1.5);
  lum += 0.07 * exp(-dot(gp, gp) * 3.0);

  // Tampo do balcão, visto ligeiramente de cima.
  if (p.y < table) {
    float d = (table - p.y) / table;
    lum = 0.07 + 0.15 * exp(-p.x * p.x * 1.1) * (1.0 - d * 0.5);
    lum += (noise(vec2(p.x * 3.0, p.y * 70.0)) - 0.5) * 0.05;
    // Sombra do pires e da chávena, caída para a direita.
    float sh = length((p - vec2(0.07, 0.165)) / vec2(0.44, 0.078));
    lum *= 0.1 + 0.9 * smoothstep(0.75, 1.1, sh);
  }
  lum = max(lum, 0.5 * (1.0 - smoothstep(0.0, 0.005, abs(p.y - table))));

  // Pires: a espessura da borda primeiro, depois o prato e a cova central.
  float edge = length((p - vec2(0.0, 0.178)) / vec2(0.36, 0.064));
  if (edge < 1.0) lum = 0.3;
  float saucer = length((p - vec2(0.0, 0.192)) / vec2(0.36, 0.064));
  if (saucer < 1.0) {
    lum = 0.66 - 0.18 * smoothstep(-0.15, 0.3, p.x);
    float well = length((p - vec2(0.0, 0.196)) / vec2(0.2, 0.034));
    lum -= 0.2 * (1.0 - smoothstep(0.9, 1.15, well));
  }

  // Asa.
  vec2 q = (p - vec2(0.2, 0.44)) / vec2(1.0, 1.2);
  if (abs(length(q) - 0.078) < 0.019 && p.x > 0.15) lum = 0.42 + 0.3 * smoothstep(-0.05, 0.08, q.y);

  // Corpo da chávena, iluminado de lado; a luz acompanha o ponteiro.
  float t = clamp((p.y - y0) / (y1 - y0), 0.0, 1.0);
  float hw = mix(0.11, 0.185, pow(t, 0.55));
  float bottom = length((p - vec2(0.0, y0)) / vec2(0.11, 0.024));
  if ((p.y >= y0 && p.y <= y1 && abs(p.x) < hw) || bottom < 1.0) {
    float sx = clamp(p.x / hw, -1.0, 1.0);
    float lx = clamp(-0.45 + m.x * 1.4, -0.9, 0.9);
    float diffuse = clamp(sx * lx + sqrt(1.0 - sx * sx) * 0.85, 0.0, 1.0);
    lum = 0.14 + 0.78 * diffuse;
    lum *= 0.75 + 0.25 * t;
  }

  // Borda e café.
  float rim = length((p - vec2(0.0, y1)) / vec2(0.185, 0.034));
  if (rim < 1.0) {
    lum = 0.95;
    if (rim < 0.84) {
      float shine = length((p - vec2(-0.05, y1 + 0.006)) / vec2(0.06, 0.008));
      lum = 0.04 + 0.4 * (1.0 - smoothstep(0.5, 1.0, shine));
    }
  }

  // Vapor: nasce na superfície do café, estreito, e abre ao subir.
  // O ponteiro abre um buraco no vapor e o movimento sopra-o para o lado.
  float s = p.y - (y1 - 0.022);
  if (s > 0.0 && (rim < 0.84 || p.y > y1)) {
    vec2 dm = p - m;
    float md = dot(dm, dm);
    float x = p.x - uWind.x * s * 1.6;
    x -= dm.x / (sqrt(md) + 0.04) * 0.07 * exp(-md * 22.0);
    x += sin(s * 10.0 - uTime * 0.9) * 0.03 * smoothstep(0.03, 0.25, s);
    x += (fbm(vec2(p.x * 3.0, s * 3.0 - uTime * 0.2)) - 0.5) * 0.3 * s;
    float w = 0.05 + 0.34 * s;
    float env = exp(-x * x / (w * w));
    float n = fbm(vec2(x * 7.0, s * 5.5 - uTime * 0.45));
    float steam = env * smoothstep(0.33, 0.53, n + 0.2 * (1.0 - smoothstep(0.0, 0.12, s)));
    steam *= smoothstep(0.0, 0.008, s) * (1.0 - smoothstep(0.15, 0.33, s));
    steam *= 1.0 - 0.92 * exp(-md * 110.0);
    lum = max(lum, steam * 0.88);
  }

  vec2 dl = p - m;
  lum += 0.07 * exp(-dot(dl, dl) * 7.0) * step(0.02, lum);
  return lum * (1.0 - smoothstep(0.9, 1.0, uv.y));
}

// Faixa de nuvens a deslizar, mais densa em baixo.
float drift(vec2 uv, float aspect) {
  vec2 q = vec2(uv.x * aspect * 1.2 + uTime * 0.05, uv.y * 1.6);
  float n = fbm(q + fbm(q * 1.9 - uTime * 0.03));
  float grad = 1.0 - uv.y;
  vec2 dm = (uv - uMouse) * vec2(aspect, 1.0);
  float light = 0.2 * exp(-dot(dm, dm) * 10.0);
  return clamp(grad * 0.75 + (n - 0.5) * 0.9 + light, 0.0, 1.0) * smoothstep(1.0, 0.75, uv.y);
}

void main() {
  vec2 p = gl_FragCoord.xy;
  vec2 uv = p / uRes;
  float aspect = uRes.x / uRes.y;
  float lum = uVariant < 0.5 ? cafe(uv, aspect) : drift(uv, aspect);
  float on = step(bayer8(p) + 0.004, lum);
  gl_FragColor = vec4(uInk * on, on);
}
`;
