// Division Generator
// Requirements: 3.4, 6.2, 6.3

import type { MathProblem, GeneratorConstraints, ProblemGenerator } from '../types';

/**
 * Generates division problems with whole-number-only constraint
 */
export class DivisionGenerator implements ProblemGenerator {
  /**
   * Generate a division problem respecting constraints
   * Always generates whole number results by constructing dividend from quotient * divisor
   */
  generate(constraints: GeneratorConstraints): MathProblem {
    const { minValue, maxValue, wholeNumbersOnly } = constraints;
    
    let dividend: number, divisor: number, quotient: number;
    
    if (wholeNumbersOnly !== false) {
      // Default behavior: generate whole number results
      [dividend, divisor, quotient] = this.generateWholeNumberResult(minValue, maxValue);
    } else {
      // Allow non-whole results (rare use case)
      divisor = this.randomInt(Math.max(1, minValue), maxValue);
      dividend = this.randomInt(minValue, maxValue);
      quotient = dividend / divisor;
    }
    
    const id = `div-${dividend}-${divisor}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    
    return {
      id,
      operands: [dividend, divisor],
      operator: '÷',
      answer: quotient,
      displayString: `${dividend} ÷ ${divisor} = ___`,
      answerDisplayString: `${dividend} ÷ ${divisor} = ${quotient}`,
    };
  }

  /**
   * Check if generator can produce problems with given constraints
   */
  canGenerate(constraints: GeneratorConstraints): boolean {
    const { minValue, maxValue } = constraints;
    // Need at least divisor of 1 and some range
    return minValue >= 0 && maxValue > minValue && maxValue >= 1;
  }

  /**
   * Get maximum unique problems possible with constraints
   */
  getMaxUniqueProblemCount(constraints: GeneratorConstraints): number {
    const { minValue, maxValue, wholeNumbersOnly } = constraints;
    const range = maxValue - minValue + 1;
    
    if (wholeNumbersOnly !== false) {
      // Estimate: fewer combinations for whole number results
      return Math.floor(range * Math.sqrt(range));
    }
    
    return range * range;
  }

  /**
   * Generate dividend and divisor such that result is a whole number
   * Strategy: pick quotient and divisor first, then calculate dividend
   */
  private generateWholeNumberResult(min: number, max: number): [number, number, number] {
    // Ensure divisor is at least 1
    const divisorMin = Math.max(1, min);
    const divisor = this.randomInt(divisorMin, Math.min(max, 12)); // Cap divisor for reasonable problems
    
    // Calculate max quotient that keeps dividend in range
    const maxQuotient = Math.floor(max / divisor);
    const quotientMin = Math.max(1, Math.ceil(min / divisor));
    
    if (maxQuotient < quotientMin) {
      // Fallback for edge cases
      return [divisor, divisor, 1];
    }
    
    const quotient = this.randomInt(quotientMin, maxQuotient);
    const dividend = quotient * divisor;
    
    return [dividend, divisor, quotient];
  }

  /**
   * Generate a random integer between min and max (inclusive)
   */
  private randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
