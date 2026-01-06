// Shared TypeScript interfaces for Math Worksheet Generator

export type GradeLevel =
  | 'pre-k'
  | 'kindergarten'
  | 'grade-1'
  | 'grade-2'
  | 'grade-3'
  | 'grade-4'
  | 'custom';

export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division';

export interface DifficultyConfig {
  numberRange: {
    min: number;
    max: number;
  };
  noCarrying: boolean;
  noBorrowing: boolean;
  wholeNumbersOnly: boolean;
  positiveResultsOnly: boolean;
  multiStep: boolean;
}

export interface LayoutConfig {
  questionCount: number;
  columns: 1 | 2;
  spacing: 'small' | 'medium' | 'large';
  includeNameDate: boolean;
  includeAnswerKey: boolean;
}

export interface WorksheetConfig {
  gradeLevel: GradeLevel;
  operations: Operation[];
  difficulty: DifficultyConfig;
  layout: LayoutConfig;
}
