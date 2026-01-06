// PDF Generator Types and Configuration
// Requirements: 5.1, 5.2

import { MathProblem } from '../math-engine/types';
import { LayoutConfig } from '../types';

/**
 * Configuration for PDF generation
 */
export interface PDFGeneratorConfig {
  problems: MathProblem[];
  layout: LayoutConfig;
  title?: string;
}

/**
 * PDF page dimensions and margins
 */
export interface PDFDimensions {
  width: number;   // in points (1 point = 1/72 inch)
  height: number;  // in points
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
}

/**
 * A4 dimensions in points (1 point = 1/72 inch)
 * A4 = 210 × 297 mm
 */
export const A4_DIMENSIONS: PDFDimensions = {
  width: 595.28,   // 210mm
  height: 841.89,  // 297mm
  margins: {
    top: 56.69,    // 20mm
    right: 56.69,  // 20mm
    bottom: 56.69, // 20mm
    left: 56.69,   // 20mm
  },
};

/**
 * Spacing constants for problem layout (in points)
 * Controls vertical spacing between problems
 */
export const SPACING_CONFIG = {
  small: {
    problemGap: 12,      // Gap between problems
    lineHeight: 18,      // Line height for problem text
    fontSize: 12,        // Font size for problems
  },
  medium: {
    problemGap: 20,
    lineHeight: 24,
    fontSize: 14,
  },
  large: {
    problemGap: 32,
    lineHeight: 32,
    fontSize: 18,
  },
} as const;

export type SpacingSize = keyof typeof SPACING_CONFIG;
