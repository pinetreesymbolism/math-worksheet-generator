// Math Engine Types
// Requirements: 6.1, 6.2, 6.4

/**
 * Represents a single math problem with operands, operator, and answer
 */
export interface MathProblem {
  id: string;
  operands: number[];
  operator: Operator;
  answer: number;
  displayString: string;      // e.g., "12 + 5 = ___"
  answerDisplayString: string; // e.g., "12 + 5 = 17"
}

/**
 * Mathematical operators supported by the engine
 */
export type Operator = '+' | '-' | '×' | '÷';

/**
 * Constraints for problem generation
 */
export interface GeneratorConstraints {
  minValue: number;
  maxValue: number;
  noCarrying?: boolean;
  noBorrowing?: boolean;
  wholeNumbersOnly?: boolean;
  positiveResultsOnly?: boolean;
}

/**
 * Interface for problem generators (one per operation type)
 */
export interface ProblemGenerator {
  /**
   * Generate a single math problem respecting the given constraints
   */
  generate(constraints: GeneratorConstraints): MathProblem;
  
  /**
   * Check if the generator can produce problems with the given constraints
   */
  canGenerate(constraints: GeneratorConstraints): boolean;
  
  /**
   * Get the maximum number of unique problems possible with given constraints
   */
  getMaxUniqueProblemCount(constraints: GeneratorConstraints): number;
}
