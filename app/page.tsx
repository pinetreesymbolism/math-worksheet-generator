"use client";

import { WorksheetForm } from "./components/WorksheetForm";
import { ToastProvider } from "./components/ui/Toast";

export default function Home() {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-slate-50">
        {/* Skip link for keyboard navigation */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <main
          id="main-content"
          className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8"
          role="main"
        >
          {/* Page Header */}
          <header className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              🧮 Math Worksheet Generator
            </h1>
            <p className="mt-2 text-lg text-slate-600">
              Create printable math worksheets for kids
            </p>
          </header>

          {/* Main Content */}
          <WorksheetForm />
        </main>
      </div>
    </ToastProvider>
  );
}
