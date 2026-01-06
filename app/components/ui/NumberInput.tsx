"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface NumberInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  error?: string;
  min?: number;
  max?: number;
  value: number;
  onChange: (value: number) => void;
}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ className, label, error, id, min, max, value, onChange, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const errorId = error ? `${inputId}-error` : undefined;
    
    // Track the raw string value to allow empty input while typing
    const [inputValue, setInputValue] = React.useState(String(value));
    
    // Sync inputValue when value prop changes externally
    React.useEffect(() => {
      setInputValue(String(value));
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;
      setInputValue(rawValue);
      
      // Only update parent if it's a valid number
      const newValue = parseInt(rawValue, 10);
      if (!isNaN(newValue)) {
        onChange(newValue);
      }
    };

    const handleBlur = () => {
      const parsedValue = parseInt(inputValue, 10);
      
      // If empty or invalid, reset to min or 0
      if (isNaN(parsedValue) || inputValue === "") {
        const resetValue = min !== undefined ? min : 0;
        setInputValue(String(resetValue));
        onChange(resetValue);
        return;
      }
      
      // Clamp value to min/max on blur
      let clampedValue = parsedValue;
      if (min !== undefined && parsedValue < min) {
        clampedValue = min;
      }
      if (max !== undefined && parsedValue > max) {
        clampedValue = max;
      }
      
      setInputValue(String(clampedValue));
      if (clampedValue !== value) {
        onChange(clampedValue);
      }
    };

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-900"
          >
            {label}
          </label>
        )}
        <input
          type="number"
          id={inputId}
          ref={ref}
          value={inputValue}
          onChange={handleChange}
          onBlur={handleBlur}
          min={min}
          max={max}
          aria-invalid={!!error}
          aria-describedby={errorId}
          className={cn(
            "flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm",
            "placeholder:text-slate-400",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 focus:border-blue-500",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-red-500 focus:ring-red-500 focus:border-red-500",
            className
          )}
          {...props}
        />
        {error && (
          <p
            id={errorId}
            className="text-sm text-red-600"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);
NumberInput.displayName = "NumberInput";

export { NumberInput };
