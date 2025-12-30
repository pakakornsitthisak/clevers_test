const ROMAN_VALUES: Record<string, number> = {
  'I': 1,
  'V': 5,
  'X': 10,
  'L': 50,
  'C': 100,
  'D': 500,
  'M': 1000,
};

export function romanToDecimal(roman: string): number {
  if (roman.length === 0) {
    return 0;
  }
  
  // For single character, return its value
  if (roman.length === 1) {
    return ROMAN_VALUES[roman] || 0;
  }
  
  return 0;
}

