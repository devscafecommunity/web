/**
 * Lógica pura por trás das animações em dithering.
 *
 * O shader (shader.ts) faz o mesmo cálculo de Bayer na GPU; estas funções
 * existem para o resto do código (tamanho do canvas, cores) e para servirem
 * de referência testável do padrão ordenado.
 */

export type Rgb = readonly [number, number, number];

export interface CanvasSize {
  readonly width: number;
  readonly height: number;
}

/**
 * Matriz de Bayer de ordem n (n potência de 2), normalizada para [0, 1).
 * Cada célula é o limiar a partir do qual um pixel com essa posição acende.
 */
export function bayerMatrix(order: number): number[][] {
  if (!Number.isInteger(order) || order < 1 || (order & (order - 1)) !== 0) {
    throw new RangeError(`A ordem de Bayer tem de ser potência de 2, recebido: ${order}`);
  }
  let matrix: number[][] = [[0]];
  for (let size = 1; size < order; size *= 2) {
    const next: number[][] = Array.from({ length: size * 2 }, () =>
      Array.from({ length: size * 2 }, () => 0),
    );
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const value = (matrix[y]?.[x] ?? 0) * 4;
        setCell(next, x, y, value);
        setCell(next, x + size, y, value + 2);
        setCell(next, x, y + size, value + 3);
        setCell(next, x + size, y + size, value + 1);
      }
    }
    matrix = next;
  }
  const cells = order * order;
  return matrix.map((row) => row.map((value) => value / cells));
}

function setCell(matrix: number[][], x: number, y: number, value: number): void {
  const row = matrix[y];
  if (row) row[x] = value;
}

/** Decide se um pixel acende: luminância (0–1) contra o limiar da sua posição. */
export function ditherPixel(luminance: number, x: number, y: number, matrix: number[][]): boolean {
  const size = matrix.length;
  const row = matrix[mod(y, size)];
  const threshold = row?.[mod(x, size)] ?? 0;
  return luminance > threshold;
}

function mod(value: number, size: number): number {
  return ((Math.floor(value) % size) + size) % size;
}

/**
 * Resolução interna do canvas: um "pixel" do dither ocupa `pixelSize` píxeis
 * CSS, por isso o canvas é desenhado pequeno e ampliado sem suavização.
 */
export function canvasSize(cssWidth: number, cssHeight: number, pixelSize: number): CanvasSize {
  const size = Math.max(1, pixelSize);
  return {
    width: Math.max(1, Math.round(cssWidth / size)),
    height: Math.max(1, Math.round(cssHeight / size)),
  };
}

/** Converte `#rgb`, `#rrggbb` ou `rgb(r, g, b)` em componentes 0–1. */
export function parseColor(input: string, fallback: Rgb = [1, 1, 1]): Rgb {
  const value = input.trim().toLowerCase();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(value)?.[1];
  if (hex) {
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((c) => c + c)
            .join('')
        : hex;
    return [
      parseInt(full.slice(0, 2), 16) / 255,
      parseInt(full.slice(2, 4), 16) / 255,
      parseInt(full.slice(4, 6), 16) / 255,
    ];
  }
  const rgb = /^rgba?\(\s*(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)/.exec(value);
  if (rgb) {
    return [clamp01(Number(rgb[1]) / 255), clamp01(Number(rgb[2]) / 255), clamp01(Number(rgb[3]) / 255)];
  }
  return fallback;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export const DITHER_VARIANTS = ['horizon', 'drift'] as const;
export type DitherVariant = (typeof DITHER_VARIANTS)[number];

/** Índice numérico passado ao shader como uniform. */
export function variantIndex(variant: string | null | undefined): number {
  const index = DITHER_VARIANTS.indexOf(variant as DitherVariant);
  return index === -1 ? 0 : index;
}
