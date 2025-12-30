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
  
  let total = 0;
  
  for (let i = 0; i < roman.length; i++) {
    const currentValue = ROMAN_VALUES[roman[i]] || 0;
    
    // Check if current value should be subtracted (when smaller value precedes larger value)
    if (i < roman.length - 1) {
      const nextValue = ROMAN_VALUES[roman[i + 1]] || 0;
      if (currentValue < nextValue) {
        // Subtract current from next and add the result
        total += (nextValue - currentValue);
        i++; // Skip next character as it's already processed
        continue;
      }
    }
    
    // Add current value normally
    total += currentValue;
  }
  
  return total;
}

