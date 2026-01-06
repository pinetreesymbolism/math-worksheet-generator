// PDF StyleSheet for Worksheet Document
// Requirements: 5.2, 5.3, 5.4, 5.5

import { StyleSheet } from '@react-pdf/renderer';
import { A4_DIMENSIONS, SPACING_CONFIG, SpacingSize } from './types';

/**
 * Base styles for the PDF document
 */
export const baseStyles = StyleSheet.create({
  page: {
    paddingTop: A4_DIMENSIONS.margins.top,
    paddingRight: A4_DIMENSIONS.margins.right,
    paddingBottom: A4_DIMENSIONS.margins.bottom,
    paddingLeft: A4_DIMENSIONS.margins.left,
    fontFamily: 'Helvetica',
    backgroundColor: '#ffffff',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#000000',
  },
  nameDate: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 12,
    marginRight: 8,
    color: '#000000',
  },
  fieldLine: {
    width: 150,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    borderBottomStyle: 'solid',
  },
  answerKeyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#000000',
  },
});

/**
 * Create dynamic styles based on spacing configuration
 */
export const createGridStyles = (spacing: SpacingSize, columns: 1 | 2) => {
  const config = SPACING_CONFIG[spacing];
  
  return StyleSheet.create({
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    problemContainer: {
      width: columns === 1 ? '100%' : '50%',
      paddingRight: columns === 2 ? 12 : 0,
      paddingLeft: columns === 2 ? 12 : 0,
      marginBottom: config.problemGap,
    },
    problem: {
      fontSize: config.fontSize,
      lineHeight: config.lineHeight / config.fontSize,
      color: '#000000',
    },
  });
};
