// Subtraction Generator
// Requirements: 3.3, 3.5, 6.2, 6.3

import type { MathProblem, GeneratorConstraints, ProblemGenerator } from '../types';

/**
 * Generates subtraction problems with optional no-borrowing and positive-results constraints
 */
export class SubtractionGenerator implements ProblemGenerator {
  /**
   * Generate a subtraction problem respecting constraints
   */
  generate(constraints: GeneratorConstraints): MathProblem {
    const { minValue, maxValue, noBorrowing, positiveResultsOnly } = constraints;
    
    let a: number, b: number;
    
    if (noBorrowing) {
      [a, b] = this.generateWithoutBorrowing(minValue, maxValue);
    } else if (positiveResultsOnly) {
      [a, b] = this.generatePositiveResult(minValue, maxValue);
    } else {
      a = this.randomInt(minValue, maxValue);
      b = this.randomInt(minValue, maxValue);
    }
    
    const answer = a - b;
    const id = `sub-${a}-${b}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    
    return {
      id,
      operands: [a, b],
      operator: '-',
      answer,
      displayString: `${a} - ${b} = ___`,
      answerDisplayString: `${a} - ${b} = ${answer}`,
    };
  }

  /**
   * Check if generator can produce problems with given constraints
   */
  canGenerate(constraints: GeneratorConstraints): boolean {
    const { minValue, maxValue } = constraints;
    return minValue >= 0 && maxValue > minValue;
  }

  /**
   * Get maximum unique problems possible with constraints
   */
  getMaxUniqueProblemCount(constraints: GeneratorConstraints): number {
    const { minValue, maxValue, noBorrowing, positiveResultsOnly } = constraints;
    const range = maxValue - minValue + 1;
    
    if (noBorrowing) {
      return Math.floor(range * range * 0.2);
    }
    
    if (positiveResultsOnly) {
      // Only half the combinations (where a >= b)
      return Math.floor((range * (range + 1)) / 2);
    }
    
    return range * range;
  }

  /**
   * Check if subtracting b from a requires borrowing
   */
  hasBorrowing(a: number, b: number): boolean {
    const aStr = a.toString();
    const bStr = b.toString();
    const maxLen = Math.max(aStr.length, bStr.length);
    
    const aPadded = aStr.padStart(maxLen, '0');
    const bPadded = bStr.padStart(maxLen, '0');
    
    // Check from right to left (least significant digit first)
    for (let i = maxLen - 1; i >= 0; i--) {
      const digitA = parseInt(aPadded[i]);
      const digitB = parseInt(bPadded[i]);
      
      if (digitA < digitB) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Generate two numbers where subtraction doesn't require borrowing
   */
  generateWithoutBorrowing(min: number, max: number): [number, number] {
    const maxAttempts = 100;
    
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      let a = this.randomInt(min, max);
      let b = this.randomInt(min, max);
      
      // Ensure a >= b for positive result
      if (a < b) {
        [a, b] = [b, a];
      }
      
      if (!this.hasBorrowing(a, b)) {
        return [a, b];
      }
    }
    
    // Fallback: generate digit by digit
    return this.generateDigitByDigit(min, max);
  }

  /**
   * Generate two numbers where a >= b (positive result)
   */
  generatePositiveResult(min: number, max: number): [number, number] {
    let a = this.randomInt(min, max);
    let b = this.randomInt(min, max);
    
    // Ensure a >= b
    if (a < b) {
      [a, b] = [b, a];
    }
    
    return [a, b];
  }

  /**
   * Generate numbers digit by digit ensuring no borrowing
   */
  private generateDigitByDigit(min: number, max: number): [number, number] {
    const maxDigits = max.toString().length;
    let a = 0;
    let b = 0;
    
    for (let i = 0; i < maxDigits; i++) {
      const placeValue = Math.pow(10, i);
      const digitA = Math.floor(Math.random() * 5) + 5; // 5-9
      const digitB = Math.floor(Math.random() * (digitA + 1)); // 0 to digitA
      
      a += digitA * placeValue;
      b += digitB * placeValue;
    }
    
    // Ensure within range
    a = Math.max(min, Math.min(max, a));
    b = Math.max(min, Math.min(max, b));
    
    // Ensure a >= b
    if (a < b) {
      [a, b] = [b, a];
    }
    
    return [a, b];
  }

  /**
   * Generate a random integer between min and max (inclusive)
   */
  private randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
