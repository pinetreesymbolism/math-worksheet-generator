"use client";

import * as React from "react";
import { FileDown } from "lucide-react";
import { Button } from "../ui/Button";

export interface GenerateButtonProps {
  isLoading: boolean;
  isDisabled: boolean;
  onClick: () => void;
}

export function GenerateButton({ isLoading, isDisabled, onClick }: GenerateButtonProps) {
  return (
    <div className="relative">
      <Button
        type="button"
        variant="primary"
        size="lg"
        isLoading={isLoading}
        disabled={isDisabled}
        onClick={onClick}
        className="w-full"
        aria-describedby={isDisabled ? "generate-button-hint" : undefined}
      >
        {!isLoading && <FileDown className="h-5 w-5" aria-hidden="true" />}
        {isLoading ? "Generating..." : "Generate Worksheet"}
      </Button>
      {/* Screen reader announcement for loading state */}
      <div
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {isLoading ? "Generating worksheet, please wait..." : ""}
      </div>
      {/* Hint for disabled state */}
      {isDisabled && !isLoading && (
        <p id="generate-button-hint" className="sr-only">
          Please fix validation errors before generating
        </p>
      )}
    </div>
  );
}
