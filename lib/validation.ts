import { z } from 'zod';

export const GradeLevelSchema = z.enum([
  'pre-k',
  'kindergarten',
  'grade-1',
  'grade-2',
  'grade-3',
  'grade-4',
  'custom',
]);

export const OperationSchema = z.enum([
  'addition',
  'subtraction',
  'multiplication',
  'division',
]);

export const DifficultyConfigSchema = z.object({
  numberRange: z.object({
    min: z.number().int().min(0),
    max: z.number().int().min(1),
  }).refine((data) => data.min < data.max, {
    message: 'Minimum must be less than maximum',
  }),
  noCarrying: z.boolean(),
  noBorrowing: z.boolean(),
  wholeNumbersOnly: z.boolean(),
  positiveResultsOnly: z.boolean(),
  multiStep: z.boolean(),
});

export const LayoutConfigSchema = z.object({
  questionCount: z.number().int().min(5).max(50),
  columns: z.union([z.literal(1), z.literal(2)]),
  spacing: z.enum(['small', 'medium', 'large']),
  includeNameDate: z.boolean(),
  includeAnswerKey: z.boolean(),
});

export const WorksheetConfigSchema = z.object({
  gradeLevel: GradeLevelSchema,
  operations: z.array(OperationSchema).min(1, 'At least one operation must be selected'),
  difficulty: DifficultyConfigSchema,
  layout: LayoutConfigSchema,
});

export type ValidatedWorksheetConfig = z.infer<typeof WorksheetConfigSchema>;
