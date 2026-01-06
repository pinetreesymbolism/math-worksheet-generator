// API Route for Worksheet Generation
// Requirements: 5.1, 5.6, 5.7, 10.3, 10.4, 10.5

import { NextRequest, NextResponse } from 'next/server';
import { MathEngine, ConstraintError } from '@/lib/math-engine';
import { generatePDF } from '@/lib/pdf-generator';
import { WorksheetConfigSchema } from '@/lib/validation';
import { ZodError } from 'zod';

/**
 * POST /api/generate-worksheet
 * 
 * Generates a PDF math worksheet based on the provided configuration.
 * 
 * Request body should match WorksheetConfig schema:
 * - gradeLevel: Grade level preset
 * - operations: Array of math operations to include
 * - difficulty: Difficulty settings (number range, constraints)
 * - layout: Layout settings (question count, columns, spacing, etc.)
 * 
 * Returns:
 * - 200: PDF binary stream with appropriate headers
 * - 400: Invalid request body (validation error)
 * - 422: Cannot generate problems with given constraints
 * - 500: Internal server error
 */
export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate request body using Zod schema
    const config = WorksheetConfigSchema.parse(body);
    
    // Generate math problems using MathEngine
    const engine = new MathEngine();
    const problems = engine.generateWorksheet(config);
    
    // Generate PDF document
    const pdfBuffer = await generatePDF({
      problems,
      layout: config.layout,
      title: 'Math Worksheet',
    });
    
    // Convert Buffer to Uint8Array for NextResponse compatibility
    const uint8Array = new Uint8Array(pdfBuffer);
    
    // Return PDF as binary stream with proper headers
    return new NextResponse(uint8Array, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="math-worksheet.pdf"',
        'Content-Length': pdfBuffer.length.toString(),
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
  } catch (error) {
    // Handle Zod validation errors
    if (error instanceof ZodError) {
      const issues = error.issues || [];
      const errorMessages = issues.map((e) => ({
        path: Array.isArray(e.path) ? e.path.join('.') : String(e.path),
        message: e.message,
      }));
      
      return NextResponse.json(
        {
          error: 'Invalid configuration',
          details: errorMessages,
        },
        { status: 400 }
      );
    }
    
    // Handle constraint errors (impossible to generate problems)
    if (error instanceof ConstraintError) {
      return NextResponse.json(
        {
          error: 'Cannot generate problems',
          details: error.message,
          suggestion: error.suggestion,
        },
        { status: 422 }
      );
    }
    
    // Handle JSON parsing errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          error: 'Invalid JSON',
          details: 'Request body must be valid JSON',
        },
        { status: 400 }
      );
    }
    
    // Log unexpected errors for debugging
    console.error('Worksheet generation error:', error);
    
    // Handle all other errors
    return NextResponse.json(
      {
        error: 'PDF generation failed',
        details: error instanceof Error ? error.message : 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
