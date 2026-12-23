import { describe, expect, it } from 'vitest';
import { bayerMatrix, canvasSize, ditherPixel, parseColor, variantIndex } from '@/lib/dither';

describe('bayerMatrix', () => {
  it('gera a matriz 2x2 clássica', () => {
    expect(bayerMatrix(2)).toEqual([
      [0, 0.5],
      [0.75, 0.25],
    ]);
  });

  it('usa cada limiar exatamente uma vez', () => {
    for (const order of [1, 2, 4, 8]) {
      const values = bayerMatrix(order).flat();
      const expected = Array.from({ length: order * order }, (_, i) => i / (order * order));
      expect([...values].sort((a, b) => a - b)).toEqual(expected);
    }
  });

  it('rejeita ordens que não são potência de 2', () => {
    for (const order of [0, 3, 6, -2, 2.5]) {
      expect(() => bayerMatrix(order)).toThrow(RangeError);
    }
  });
});

describe('ditherPixel', () => {
  const matrix = bayerMatrix(4);

  it('nunca acende a preto e acende sempre a branco', () => {
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        expect(ditherPixel(0, x, y, matrix)).toBe(false);
        expect(ditherPixel(1, x, y, matrix)).toBe(true);
      }
    }
  });

  it('acende metade dos pontos a 50% de luminância', () => {
    let on = 0;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (ditherPixel(0.5, x, y, matrix)) on++;
    expect(on).toBe(32);
  });

  it('repete o padrão, incluindo em coordenadas negativas', () => {
    expect(ditherPixel(0.3, 5, 6, matrix)).toBe(ditherPixel(0.3, 1, 2, matrix));
    expect(ditherPixel(0.3, -3, -2, matrix)).toBe(ditherPixel(0.3, 1, 2, matrix));
  });

  it('trata uma matriz vazia como limiar zero', () => {
    expect(ditherPixel(0.1, 0, 0, [[]])).toBe(true);
  });
});

describe('canvasSize', () => {
  it('divide o tamanho CSS pelo tamanho do ponto', () => {
    expect(canvasSize(1280, 400, 4)).toEqual({ width: 320, height: 100 });
  });

  it('nunca devolve dimensões nulas', () => {
    expect(canvasSize(0, 0, 4)).toEqual({ width: 1, height: 1 });
    expect(canvasSize(10, 10, 0)).toEqual({ width: 10, height: 10 });
  });
});

describe('parseColor', () => {
  it('lê hexadecimal curto e longo', () => {
    expect(parseColor('#fff')).toEqual([1, 1, 1]);
    expect(parseColor(' #000000 ')).toEqual([0, 0, 0]);
    expect(parseColor('#FF8000')[1]).toBeCloseTo(128 / 255);
  });

  it('lê rgb() e rgba(), com vírgulas ou espaços', () => {
    expect(parseColor('rgb(255, 0, 0)')).toEqual([1, 0, 0]);
    expect(parseColor('rgba(0 255 0 / 0.5)')).toEqual([0, 1, 0]);
    expect(parseColor('rgb(999, 0, 0)')).toEqual([1, 0, 0]);
  });

  it('usa o fallback quando não reconhece a cor', () => {
    expect(parseColor('papayawhip')).toEqual([1, 1, 1]);
    expect(parseColor('', [0, 0, 0])).toEqual([0, 0, 0]);
  });
});

describe('variantIndex', () => {
  it('mapeia cada variante para o índice do shader', () => {
    expect(variantIndex('horizon')).toBe(0);
    expect(variantIndex('drift')).toBe(1);
  });

  it('cai na primeira variante para valores desconhecidos', () => {
    expect(variantIndex('nope')).toBe(0);
    expect(variantIndex(undefined)).toBe(0);
    expect(variantIndex(null)).toBe(0);
  });
});
