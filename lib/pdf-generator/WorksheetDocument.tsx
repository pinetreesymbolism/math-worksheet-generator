// PDF Worksheet Document Component
// Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 8.1, 8.2, 8.3

import React from 'react';
import { Document, Page, Text, View } from '@react-pdf/renderer';
import { MathProblem } from '../math-engine/types';
import { LayoutConfig } from '../types';
import { baseStyles, createGridStyles } from './styles';
import { PDFGeneratorConfig } from './types';

/**
 * Header component with title and optional name/date fields
 */
interface HeaderProps {
  title: string;
  includeNameDate: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, includeNameDate }) => (
  <View style={baseStyles.header}>
    <Text style={baseStyles.title}>{title}</Text>
    {includeNameDate && (
      <View style={baseStyles.nameDate}>
        <View style={baseStyles.field}>
          <Text style={baseStyles.fieldLabel}>Name:</Text>
          <View style={baseStyles.fieldLine} />
        </View>
        <View style={baseStyles.field}>
          <Text style={baseStyles.fieldLabel}>Date:</Text>
          <View style={baseStyles.fieldLine} />
        </View>
      </View>
    )}
  </View>
);

/**
 * Problems grid component with configurable columns and spacing
 */
interface ProblemsGridProps {
  problems: MathProblem[];
  columns: 1 | 2;
  spacing: LayoutConfig['spacing'];
  showAnswers?: boolean;
}

const ProblemsGrid: React.FC<ProblemsGridProps> = ({
  problems,
  columns,
  spacing,
  showAnswers = false,
}) => {
  const gridStyles = createGridStyles(spacing, columns);

  return (
    <View style={gridStyles.grid}>
      {problems.map((problem) => (
        <View key={problem.id} style={gridStyles.problemContainer}>
          <Text style={gridStyles.problem}>
            {showAnswers ? problem.answerDisplayString : problem.displayString}
          </Text>
        </View>
      ))}
    </View>
  );
};

/**
 * Main worksheet document component
 * Generates a PDF with problems and optional answer key
 */
export const WorksheetDocument: React.FC<PDFGeneratorConfig> = ({
  problems,
  layout,
  title = 'Math Worksheet',
}) => (
  <Document>
    {/* Main worksheet page */}
    <Page size="A4" style={baseStyles.page}>
      <Header title={title} includeNameDate={layout.includeNameDate} />
      <ProblemsGrid
        problems={problems}
        columns={layout.columns}
        spacing={layout.spacing}
      />
    </Page>

    {/* Answer key page (if enabled) */}
    {layout.includeAnswerKey && (
      <Page size="A4" style={baseStyles.page}>
        <View style={baseStyles.header}>
          <Text style={baseStyles.answerKeyTitle}>Answer Key</Text>
        </View>
        <ProblemsGrid
          problems={problems}
          columns={layout.columns}
          spacing={layout.spacing}
          showAnswers={true}
        />
      </Page>
    )}
  </Document>
);

export default WorksheetDocument;
