// PDF Generator Module
// Requirements: 5.1, 5.6

import { renderToBuffer } from '@react-pdf/renderer';
import { WorksheetDocument } from './WorksheetDocument';
import { PDFGeneratorConfig } from './types';
import React from 'react';

/**
 * Generate a PDF worksheet from the given configuration
 * @param config - PDF generation configuration including problems and layout
 * @returns Promise<Buffer> - The generated PDF as a buffer
 */
export async function generatePDF(config: PDFGeneratorConfig): Promise<Buffer> {
  const document = React.createElement(WorksheetDocument, config);
  const buffer = await renderToBuffer(document);
  return Buffer.from(buffer);
}

// Re-export types for convenience
export type { PDFGeneratorConfig } from './types';
export { A4_DIMENSIONS, SPACING_CONFIG } from './types';
export { WorksheetDocument } from './WorksheetDocument';
