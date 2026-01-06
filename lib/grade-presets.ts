// Grade presets for Math Worksheet Generator
// Requirements: 7.1, 7.2, 7.3

import type { GradeLevel, Operation, DifficultyConfig, LayoutConfig } from './types';

export interface GradePreset {
  gradeLevel: GradeLevel;
  displayName: string;
  operations: Operation[];
  difficulty: DifficultyConfig;
  layout: Partial<LayoutConfig>;
}

export const GRADE_PRESETS: Record<GradeLevel, GradePreset> = {
  'pre-k': {
    gradeLevel: 'pre-k',
    displayName: 'Pre-K',
    operations: ['addition'],
    difficulty: {
      numberRange: { min: 1, max: 5 },
      noCarrying: true,
      noBorrowing: true,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 8,
      spacing: 'large',
    },
  },
  'kindergarten': {
    gradeLevel: 'kindergarten',
    displayName: 'Kindergarten',
    operations: ['addition', 'subtraction'],
    difficulty: {
      numberRange: { min: 1, max: 10 },
      noCarrying: true,
      noBorrowing: true,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 12,
      spacing: 'large',
    },
  },
  'grade-1': {
    gradeLevel: 'grade-1',
    displayName: 'Grade 1',
    operations: ['addition', 'subtraction'],
    difficulty: {
      numberRange: { min: 1, max: 20 },
      noCarrying: true,
      noBorrowing: true,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 15,
      spacing: 'medium',
    },
  },
  'grade-2': {
    gradeLevel: 'grade-2',
    displayName: 'Grade 2',
    operations: ['addition', 'subtraction'],
    difficulty: {
      numberRange: { min: 1, max: 50 },
      noCarrying: false,
      noBorrowing: false,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 20,
      spacing: 'medium',
    },
  },
  'grade-3': {
    gradeLevel: 'grade-3',
    displayName: 'Grade 3',
    operations: ['addition', 'subtraction', 'multiplication', 'division'],
    difficulty: {
      numberRange: { min: 1, max: 100 },
      noCarrying: false,
      noBorrowing: false,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 25,
      spacing: 'medium',
    },
  },
  'grade-4': {
    gradeLevel: 'grade-4',
    displayName: 'Grade 4',
    operations: ['addition', 'subtraction', 'multiplication', 'division'],
    difficulty: {
      numberRange: { min: 1, max: 1000 },
      noCarrying: false,
      noBorrowing: false,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: true,
    },
    layout: {
      questionCount: 30,
      spacing: 'small',
    },
  },
  'custom': {
    gradeLevel: 'custom',
    displayName: 'Custom',
    operations: ['addition'],
    difficulty: {
      numberRange: { min: 1, max: 100 },
      noCarrying: false,
      noBorrowing: false,
      wholeNumbersOnly: true,
      positiveResultsOnly: true,
      multiStep: false,
    },
    layout: {
      questionCount: 20,
      spacing: 'medium',
    },
  },
};

/**
 * Get the preset configuration for a specific grade level
 * @param gradeLevel - The grade level to get the preset for
 * @returns The grade preset configuration
 */
export function getGradePreset(gradeLevel: GradeLevel): GradePreset {
  return GRADE_PRESETS[gradeLevel];
}
