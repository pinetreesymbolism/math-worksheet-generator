// Multiplication Generator
// Requirements: 6.2, 6.3

import type { MathProblem, GeneratorConstraints, ProblemGenerator } from '../types';

/**
 * Generates multiplication problems respecting number range constraints
 */
export class MultiplicationGenerator implements ProblemGenerator {
  /**
   * Generate a multiplication problem respecting constraints
   */
  generate(constraints: GeneratorConstraints): MathProblem {
    const { minValue, maxValue } = constraints;
    
    const a = this.randomInt(minValue, maxValue);
    const b = this.randomInt(minValue, maxValue);
    const answer = a * b;
    
    const id = `mul-${a}-${b}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    
    return {
      id,
      operands: [a, b],
      operator: '×',
      answer,
      displayString: `${a} × ${b} = ___`,
      answerDisplayString: `${a} × ${b} = ${answer}`,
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
    const { minValue, maxValue } = constraints;
    const range = maxValue - minValue + 1;
    return range * range;
  }

  /**
   * Generate a random integer between min and max (inclusive)
   */
  private randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}
