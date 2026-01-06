"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { GradeSelector } from "./GradeSelector";
import { OperationSelector } from "./OperationSelector";
import { DifficultyConfig } from "./DifficultyConfig";
import { LayoutConfig } from "./LayoutConfig";
import { GenerateButton } from "./GenerateButton";
import { PreviewPanel } from "../PreviewPanel";
import { useToast } from "../ui/Toast";
import { getGradePreset } from "@/lib/grade-presets";
import type {
  GradeLevel,
  Operation,
  DifficultyConfig as DifficultyConfigType,
  LayoutConfig as LayoutConfigType,
  WorksheetConfig,
} from "@/lib/types";

interface ValidationErrors {
  operations?: string;
  numberRange?: string;
  questionCount?: string;
}

const DEFAULT_LAYOUT: LayoutConfigType = {
  questionCount: 20,
  columns: 2,
  spacing: "medium",
  includeNameDate: true,
  includeAnswerKey: true,
};

export function WorksheetForm() {
  // Form state
  const [gradeLevel, setGradeLevel] = React.useState<GradeLevel>("kindergarten");
  const [operations, setOperations] = React.useState<Operation[]>(["addition", "subtraction"]);
  const [difficulty, setDifficulty] = React.useState<DifficultyConfigType>(
    getGradePreset("kindergarten").difficulty
  );
  const [layout, setLayout] = React.useState<LayoutConfigType>({
    ...DEFAULT_LAYOUT,
    ...getGradePreset("kindergarten").layout,
  });
  
  // UI state
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [errors, setErrors] = React.useState<ValidationErrors>({});
  const [isDirty, setIsDirty] = React.useState(false);
  const [showPresetPrompt, setShowPresetPrompt] = React.useState(false);
  const [pendingGrade, setPendingGrade] = React.useState<GradeLevel | null>(null);

  // Toast for success/error notifications
  const { showToast } = useToast();

  // Ref for screen reader announcements
  const announcementRef = React.useRef<HTMLDivElement>(null);

  // Build config object for preview and API
  const config: WorksheetConfig = React.useMemo(
    () => ({ gradeLevel, operations, difficulty, layout }),
    [gradeLevel, operations, difficulty, layout]
  );

  // Announce validation errors to screen readers
  const announceErrors = React.useCallback((errorMessages: string[]) => {
    if (announcementRef.current && errorMessages.length > 0) {
      announcementRef.current.textContent = `Validation errors: ${errorMessages.join(". ")}`;
    }
  }, []);

  // Validation
  React.useEffect(() => {
    const newErrors: ValidationErrors = {};
    const errorMessages: string[] = [];
    
    if (operations.length === 0) {
      newErrors.operations = "Please select at least one operation";
      errorMessages.push("Please select at least one operation");
    }
    
    if (difficulty.numberRange.min >= difficulty.numberRange.max) {
      newErrors.numberRange = "Maximum must be greater than minimum";
      errorMessages.push("Maximum must be greater than minimum");
    }
    
    if (layout.questionCount < 5 || layout.questionCount > 50) {
      newErrors.questionCount = "Question count must be between 5 and 50";
      errorMessages.push("Question count must be between 5 and 50");
    }
    
    setErrors(newErrors);
    
    // Only announce errors when form is dirty (user has interacted)
    if (isDirty) {
      announceErrors(errorMessages);
    }
  }, [operations, difficulty.numberRange, layout.questionCount, isDirty, announceErrors]);

  const isValid = Object.keys(errors).length === 0;

  // Handle grade change with preset prompt
  const handleGradeChange = (newGrade: GradeLevel) => {
    if (isDirty && newGrade !== "custom") {
      setPendingGrade(newGrade);
      setShowPresetPrompt(true);
    } else {
      applyGradePreset(newGrade);
    }
  };

  const applyGradePreset = (grade: GradeLevel) => {
    const preset = getGradePreset(grade);
    setGradeLevel(grade);
    setOperations(preset.operations);
    setDifficulty(preset.difficulty);
    setLayout({ ...DEFAULT_LAYOUT, ...preset.layout });
    setIsDirty(false);
    setShowPresetPrompt(false);
    setPendingGrade(null);
  };

  const handleKeepSettings = () => {
    if (pendingGrade) {
      setGradeLevel(pendingGrade);
    }
    setShowPresetPrompt(false);
    setPendingGrade(null);
  };

  // Mark form as dirty when user changes settings
  const handleOperationsChange = (ops: Operation[]) => {
    setOperations(ops);
    setIsDirty(true);
  };

  const handleDifficultyChange = (diff: DifficultyConfigType) => {
    setDifficulty(diff);
    setIsDirty(true);
  };

  const handleLayoutChange = (lay: LayoutConfigType) => {
    setLayout(lay);
    setIsDirty(true);
  };

  // Generate worksheet
  const handleGenerate = async () => {
    if (!isValid || isGenerating) return;

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-worksheet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to generate worksheet");
      }

      // Download the PDF
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "math-worksheet.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      // Show success toast
      showToast("Worksheet downloaded successfully!", "success");
    } catch (error) {
      console.error("Generation failed:", error);
      showToast(
        error instanceof Error ? error.message : "Failed to generate worksheet",
        "error"
      );
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle keyboard navigation for modal
  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleKeepSettings();
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
      {/* Screen reader announcements for validation errors */}
      <div
        ref={announcementRef}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      />

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Worksheet Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <GradeSelector value={gradeLevel} onChange={handleGradeChange} />
            
            <OperationSelector
              value={operations}
              onChange={handleOperationsChange}
              error={errors.operations}
            />
          </CardContent>
        </Card>

        <DifficultyConfig
          value={difficulty}
          onChange={handleDifficultyChange}
          numberRangeError={errors.numberRange}
        />

        <LayoutConfig
          value={layout}
          onChange={handleLayoutChange}
          questionCountError={errors.questionCount}
        />

        <GenerateButton
          isLoading={isGenerating}
          isDisabled={!isValid}
          onClick={handleGenerate}
        />
      </div>

      <div className="lg:sticky lg:top-6 lg:self-start">
        <PreviewPanel config={config} />
      </div>

      {/* Preset Prompt Modal */}
      {showPresetPrompt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preset-prompt-title"
          onKeyDown={handleModalKeyDown}
        >
          <div className="mx-4 w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2
              id="preset-prompt-title"
              className="text-lg font-semibold text-slate-900"
            >
              Apply Grade Preset?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              You have customized settings. Would you like to replace them with
              the preset for {pendingGrade ? getGradePreset(pendingGrade).displayName : ""}?
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => pendingGrade && applyGradePreset(pendingGrade)}
                className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                autoFocus
              >
                Apply Preset
              </button>
              <button
                type="button"
                onClick={handleKeepSettings}
                className="flex-1 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Keep Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
