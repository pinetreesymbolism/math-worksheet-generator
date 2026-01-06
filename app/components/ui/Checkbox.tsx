"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;
    const descriptionId = description ? `${checkboxId}-description` : undefined;

    return (
      <div className="flex items-start gap-3">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            id={checkboxId}
            ref={ref}
            className="peer sr-only"
            aria-describedby={descriptionId}
            {...props}
          />
          <div
            className={cn(
              "h-5 w-5 shrink-0 rounded border border-slate-300 bg-white transition-colors",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2",
              "peer-checked:border-blue-600 peer-checked:bg-blue-600",
              "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
              className
            )}
            aria-hidden="true"
          >
            <Check
              className={cn(
                "h-full w-full text-white opacity-0 transition-opacity",
                "peer-checked:opacity-100"
              )}
              strokeWidth={3}
            />
          </div>
          {/* Overlay the visual checkbox to show check mark */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 flex items-center justify-center",
              "opacity-0 peer-checked:opacity-100"
            )}
            aria-hidden="true"
          >
            <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />
          </div>
        </div>
        {(label || description) && (
          <div className="flex flex-col gap-0.5">
            {label && (
              <label
                htmlFor={checkboxId}
                className="text-sm font-medium leading-none text-slate-900 cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {label}
              </label>
            )}
            {description && (
              <p
                id={descriptionId}
                className="text-sm text-slate-500"
              >
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
