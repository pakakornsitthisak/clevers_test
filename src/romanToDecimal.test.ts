import { describe, it, expect } from 'vitest';
import { romanToDecimal } from './romanToDecimal';

describe('romanToDecimal', () => {
  it('should convert single symbol I to 1', () => {
    expect(romanToDecimal('I')).toBe(1);
  });

  it('should convert single symbol V to 5', () => {
    expect(romanToDecimal('V')).toBe(5);
  });

  it('should convert single symbol X to 10', () => {
    expect(romanToDecimal('X')).toBe(10);
  });

  it('should convert single symbol L to 50', () => {
    expect(romanToDecimal('L')).toBe(50);
  });

  it('should convert single symbol C to 100', () => {
    expect(romanToDecimal('C')).toBe(100);
  });

  it('should convert single symbol D to 500', () => {
    expect(romanToDecimal('D')).toBe(500);
  });

  it('should convert single symbol M to 1000', () => {
    expect(romanToDecimal('M')).toBe(1000);
  });
});

