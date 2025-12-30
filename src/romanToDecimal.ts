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
  
  // For multiple characters, process with subtraction logic
  let total = 0;
  for (let i = 0; i < roman.length; i++) {
    const currentValue = ROMAN_VALUES[roman[i]] || 0;
    
    // Check if we need to subtract (smaller value before larger value)
    if (i < roman.length - 1) {
      const nextValue = ROMAN_VALUES[roman[i + 1]] || 0;
      if (currentValue < nextValue) {
        // Subtract current value from next value and add to total
        total += (nextValue - currentValue);
        i++; // Skip the next character since we've already processed it
        continue;
      }
    }
    
    // Otherwise, add the current value
    total += currentValue;
  }
  
  return total;
}

