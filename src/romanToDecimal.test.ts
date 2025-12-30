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

  it('should convert II to 2', () => {
    expect(romanToDecimal('II')).toBe(2);
  });

  it('should convert III to 3', () => {
    expect(romanToDecimal('III')).toBe(3);
  });

  it('should convert VI to 6', () => {
    expect(romanToDecimal('VI')).toBe(6);
  });

  it('should convert VII to 7', () => {
    expect(romanToDecimal('VII')).toBe(7);
  });

  it('should convert VIII to 8', () => {
    expect(romanToDecimal('VIII')).toBe(8);
  });

  it('should convert MMVI to 2006', () => {
    expect(romanToDecimal('MMVI')).toBe(2006);
  });

  it('should convert IV to 4', () => {
    expect(romanToDecimal('IV')).toBe(4);
  });

  it('should convert IX to 9', () => {
    expect(romanToDecimal('IX')).toBe(9);
  });

  it('should convert XL to 40', () => {
    expect(romanToDecimal('XL')).toBe(40);
  });

  it('should convert XC to 90', () => {
    expect(romanToDecimal('XC')).toBe(90);
  });

  it('should convert CD to 400', () => {
    expect(romanToDecimal('CD')).toBe(400);
  });

  it('should convert CM to 900', () => {
    expect(romanToDecimal('CM')).toBe(900);
  });

  it('should convert MCMXLIV to 1944', () => {
    expect(romanToDecimal('MCMXLIV')).toBe(1944);
  });

  it('should convert MCMIII to 1903', () => {
    expect(romanToDecimal('MCMIII')).toBe(1903);
  });

  it('should convert XXXIX to 39', () => {
    expect(romanToDecimal('XXXIX')).toBe(39);
  });

  it('should convert XIV to 14', () => {
    expect(romanToDecimal('XIV')).toBe(14);
  });

  it('should convert XIX to 19', () => {
    expect(romanToDecimal('XIX')).toBe(19);
  });

  it('should convert XLV to 45', () => {
    expect(romanToDecimal('XLV')).toBe(45);
  });

  it('should convert XCIX to 99', () => {
    expect(romanToDecimal('XCIX')).toBe(99);
  });

  it('should convert CDXLIV to 444', () => {
    expect(romanToDecimal('CDXLIV')).toBe(444);
  });

  it('should convert DCCC to 800', () => {
    expect(romanToDecimal('DCCC')).toBe(800);
  });

  it('should convert MMMCMXCIX to 3999', () => {
    expect(romanToDecimal('MMMCMXCIX')).toBe(3999);
  });
});

