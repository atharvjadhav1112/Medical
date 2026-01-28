"use client";

import React from "react";
import { Check, Loader2 } from "lucide-react";

interface Step {
  id: string;
  label: string;
  description: string;
}

interface ProcessingStepperProps {
  currentStep: number;
  totalSteps: number;
}

const STEPS: Step[] = [
  {
    id: "preprocessing",
    label: "Preprocessing",
    description: "Preparing image for analysis",
  },
  {
    id: "dcgan",
    label: "DCGAN Generation",
    description: "Generating synthetic images",
  },
  {
    id: "ddpm",
    label: "DDPM Generation",
    description: "Diffusion-based synthesis",
  },
  {
    id: "classification",
    label: "Classification",
    description: "Evaluating combined dataset",
  },
];

export function ProcessingStepper({
  currentStep,
  totalSteps,
}: ProcessingStepperProps) {
  return (
    <div className="w-full">
      <div className="space-y-4">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentStep;
          const isActive = index === currentStep;

          return (
            <div key={step.id} className="flex gap-4">
              {/* Step indicator */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    isCompleted
                      ? "bg-primary border-primary"
                      : isActive
                        ? "border-primary bg-card"
                        : "border-border bg-card"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-primary-foreground" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                  ) : (
                    <span className="text-xs font-semibold text-muted">
                      {index + 1}
                    </span>
                  )}
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={`w-1 h-12 mt-2 transition-all ${
                      isCompleted ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>

              {/* Step content */}
              <div className="flex-1 py-2">
                <p
                  className={`font-semibold transition-colors ${
                    isActive
                      ? "text-primary"
                      : isCompleted
                        ? "text-foreground"
                        : "text-muted-foreground"
                  }`}
                >
                  {step.label}
                </p>
                <p
                  className={`text-sm transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-6 w-full bg-border rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-primary to-secondary h-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
}
