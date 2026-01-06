// Math Engine Orchestrator
// Requirements: 6.1, 6.5, 6.6, 6.7

import type { Operation, WorksheetConfig } from '../types';
import type { MathProblem, GeneratorConstraints, ProblemGenerator } from './types';
import {
  AdditionGenerator,
  SubtractionGenerator,
  MultiplicationGenerator,
  DivisionGenerator,
} from './generators';

/**
 * Error thrown when constraints make generation impossible
 */
export class ConstraintError extends Error {
  constructor(
    message: string,
    public readonly constraint: string,
    public readonly suggestion?: string
  ) {
    super(message);
    this.name = 'ConstraintError';
  }
}

/**
 * Main math engine class that orchestrates problem generation
 */
export class MathEngine {
  private generators: Map<Operation, ProblemGenerator>;
  private usedProblems: Set<string>;

  constructor() {
    this.generators = new Map();
    this.usedProblems = new Set();
    
    // Register all generators
    this.generators.set('addition', new AdditionGenerator());
    this.generators.set('subtraction', new SubtractionGenerator());
    this.generators.set('multiplication', new MultiplicationGenerator());
    this.generators.set('division', new DivisionGenerator());
  }

  /**
   * Register a generator for a specific operation type
   */
  registerGenerator(operation: Operation, generator: ProblemGenerator): void {
    this.generators.set(operation, generator);
  }

  /**
   * Generate a complete worksheet with the specified configuration
   * @returns Array of math problems, may be fewer than requested if constraints limit unique problems
   */
  generateWorksheet(config: WorksheetConfig): MathProblem[] {
    this.usedProblems.clear();
    const problems: MathProblem[] = [];
    const constraints = this.mapConstraints(config);
    const { questionCount } = config.layout;
    const { operations } = config;

    // Validate that we have generators for all requested operations
    for (const op of operations) {
      if (!this.generators.has(op)) {
        throw new Error(`No generator registered for operation: ${op}`);
      }
    }

    // Track consecutive failures to detect when we can't generate more
    let consecutiveFailures = 0;
    const maxConsecutiveFailures = operations.length * 50;

    for (let i = 0; i < questionCount && consecutiveFailures < maxConsecutiveFailures; i++) {
      const operation = this.selectOperation(operations, i);
      const generator = this.generators.get(operation)!;

      let attempts = 0;
      const maxAttempts = 100;
      let problem: MathProblem | null = null;

      while (attempts < maxAttempts) {
        problem = generator.generate(constraints);
        const signature = this.getProblemSignature(problem);
        
        if (!this.usedProblems.has(signature)) {
          this.usedProblems.add(signature);
          consecutiveFailures = 0;
          break;
        }
        attempts++;
        problem = null;
      }

      if (problem) {
        problems.push(problem);
      } else {
        consecutiveFailures++;
        i--; // Retry with potentially different operation
      }
    }

    // Notify if we couldn't generate the requested count
    if (problems.length < questionCount && problems.length > 0) {
      console.warn(
        `Could only generate ${problems.length} unique problems out of ${questionCount} requested. ` +
        `Consider expanding the number range or relaxing constraints.`
      );
    }

    if (problems.length === 0) {
      throw new ConstraintError(
        'Cannot generate any problems with current constraints',
        'constraints',
        'Try expanding the number range or relaxing constraints'
      );
    }

    return problems;
  }

  /**
   * Select an operation from the available operations
   * Uses round-robin with randomization for balanced distribution
   */
  private selectOperation(operations: Operation[], index: number): Operation {
    // For mixed operations, distribute evenly with some randomization
    if (operations.length > 1) {
      // 70% chance to follow round-robin, 30% random for variety
      if (Math.random() < 0.7) {
        return operations[index % operations.length];
      }
    }
    return operations[Math.floor(Math.random() * operations.length)];
  }

  /**
   * Generate a unique signature for a problem to detect duplicates
   */
  private getProblemSignature(problem: MathProblem): string {
    return `${problem.operands[0]}${problem.operator}${problem.operands[1]}`;
  }

  /**
   * Map worksheet config to generator constraints
   */
  private mapConstraints(config: WorksheetConfig): GeneratorConstraints {
    return {
      minValue: config.difficulty.numberRange.min,
      maxValue: config.difficulty.numberRange.max,
      noCarrying: config.difficulty.noCarrying,
      noBorrowing: config.difficulty.noBorrowing,
      wholeNumbersOnly: config.difficulty.wholeNumbersOnly,
      positiveResultsOnly: config.difficulty.positiveResultsOnly,
    };
  }

  /**
   * Get the maximum number of unique problems possible for given config
   */
  getMaxUniqueProblemCount(config: WorksheetConfig): number {
    const constraints = this.mapConstraints(config);
    let total = 0;
    
    for (const op of config.operations) {
      const generator = this.generators.get(op);
      if (generator) {
        total += generator.getMaxUniqueProblemCount(constraints);
      }
    }
    
    return total;
  }
}

export * from './types';
export * from './generators';
