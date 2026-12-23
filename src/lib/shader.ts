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

// Planície em perspetiva com veios escuros a correr para o observador
// e vapor a subir acima do horizonte.
float horizon(vec2 uv, float aspect) {
  float h = 0.80;
  vec2 m = uMouse;
  if (uv.y < h) {
    float d = h - uv.y;
    float z = 0.16 / (d + 0.015);
    float x = (uv.x - 0.5) * aspect * z * 1.5;
    vec2 g = vec2(x, z + uTime * 0.22);
    float n = fbm(g * 0.8);
    float near = pow(d / h, 0.7);
    // Teto de luminância: o primeiro plano fica em trama, nunca em branco cheio.
    float lum = near * 0.5 + (n - 0.5) * 0.42 * (near + 0.3);
    lum = min(lum, 0.6);

    // Veios: contornos de um ruído esticado em profundidade, para correrem
    // como trilhos em direção ao ponto de fuga.
    vec2 gv = vec2(x * 1.15, z * 0.2 + uTime * 0.045);
    float vein = min(abs(fbm(gv + 4.0) - 0.5), abs(fbm(gv * vec2(1.6, 0.8) + 11.0) - 0.47));
    float width = 0.009 + 0.013 * near;
    lum *= smoothstep(width * 0.6, width * 1.5, vein);

    // A luz segue o ponteiro.
    vec2 dm = (uv - m) * vec2(aspect, 1.0);
    lum += 0.22 * exp(-dot(dm, dm) * 9.0) * smoothstep(0.0, 0.08, d);

    // Linha do horizonte.
    lum = max(lum, 0.55 * (1.0 - smoothstep(0.0, 0.012, d)));
    return lum;
  }
  float d = uv.y - h;
  vec2 q = vec2(uv.x * aspect * 1.8, d * 7.0 - uTime * 0.09);
  float s = fbm(q + fbm(q * 1.6 + uTime * 0.04));
  return smoothstep(0.5, 0.95, s) * (1.0 - smoothstep(0.02, 0.2, d)) * 0.55;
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
  float lum = uVariant < 0.5 ? horizon(uv, aspect) : drift(uv, aspect);
  float on = step(bayer8(p) + 0.004, lum);
  gl_FragColor = vec4(uInk * on, on);
}
`;
