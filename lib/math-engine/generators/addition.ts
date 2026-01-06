// Addition Generator
// Requirements: 3.2, 6.2, 6.3

import type { MathProblem, GeneratorConstraints, ProblemGenerator } from '../types';

/**
 * Generates addition problems with optional no-carrying constraint
 */
export class AdditionGenerator implements ProblemGenerator {
  /**
   * Generate an addition problem respecting constraints
   */
  generate(constraints: GeneratorConstraints): MathProblem {
    const { minValue, maxValue, noCarrying } = constraints;
    
    let a: number, b: number;
    
    if (noCarrying) {
      [a, b] = this.generateWithoutCarrying(minValue, maxValue);
    } else {
      a = this.randomInt(minValue, maxValue);
      b = this.randomInt(minValue, maxValue);
    }
    
    const answer = a + b;
    const id = `add-${a}-${b}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    
    return {
      id,
      operands: [a, b],
      operator: '+',
      answer,
      displayString: `${a} + ${b} = ___`,
      answerDisplayString: `${a} + ${b} = ${answer}`,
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
    const { minValue, maxValue, noCarrying } = constraints;
    const range = maxValue - minValue + 1;
    
    if (noCarrying) {
      // Rough estimate for no-carrying constraint
      return Math.floor(range * range * 0.3);
    }
    
    return range * range;
  }

  /**
   * Check if adding two numbers requires carrying
   */
  hasCarrying(a: number, b: number): boolean {
    const aStr = a.toString();
    const bStr = b.toString();
    const maxLen = Math.max(aStr.length, bStr.length);
    
    const aPadded = aStr.padStart(maxLen, '0');
    const bPadded = bStr.padStart(maxLen, '0');
    
    for (let i = 0; i < maxLen; i++) {
      const digitSum = parseInt(aPadded[i]) + parseInt(bPadded[i]);
      if (digitSum > 9) {
        return true;
      }
    }
    
    return false;
  }

  /**
   * Generate two numbers that don't require carrying when added
   */
  private generateWithoutCarrying(min: number, max: number): [number, number] {
    const maxAttempts = 100;
    
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const a = this.randomInt(min, max);
      const b = this.randomInt(min, max);
      
      if (!this.hasCarrying(a, b)) {
        return [a, b];
      }
    }
    
    // Fallback: generate digit by digit to ensure no carrying
    return this.generateDigitByDigit(min, max);
  }

  /**
   * Generate numbers digit by digit ensuring no carrying
   */
  private generateDigitByDigit(min: number, max: number): [number, number] {
    const maxDigits = max.toString().length;
    let a = 0;
    let b = 0;
    
    for (let i = 0; i < maxDigits; i++) {
      const placeValue = Math.pow(10, i);
      const digitA = Math.floor(Math.random() * 5); // 0-4
      const digitB = Math.floor(Math.random() * (9 - digitA + 1)); // 0 to (9-digitA)
      
      a += digitA * placeValue;
      b += digitB * placeValue;
    }
    
    // Ensure within range
    a = Math.max(min, Math.min(max, a));
    b = Math.max(min, Math.min(max, b));
    
    // Final check - if still has carrying, use simple single digits
    if (this.hasCarrying(a, b)) {
      a = Math.min(4, max);
      b = Math.min(4, max);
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
