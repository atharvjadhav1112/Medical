"use client";

import React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";

interface Metrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1_score: number;
}

interface ResultsDisplayProps {
  originalImage: string;
  dcganImages: string[];
  ddpmImages: string[];
  prediction: string;
  metrics: Metrics;
}

export function ResultsDisplay({
  originalImage,
  dcganImages,
  ddpmImages,
  prediction,
  metrics,
}: ResultsDisplayProps) {
  const isPneumonia = prediction.toLowerCase().includes("pneumonia");

  return (
    <div className="space-y-8 w-full">
      {/* Prediction result */}
      <div
        className={`rounded-lg p-6 border-2 ${
          isPneumonia
            ? "border-destructive/50 bg-destructive/10"
            : "border-primary/50 bg-primary/10"
        }`}
      >
        <div className="flex items-start gap-3">
          {isPneumonia ? (
            <AlertCircle className="w-6 h-6 text-destructive mt-1 flex-shrink-0" />
          ) : (
            <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
          )}
          <div>
            <p className="text-sm text-muted-foreground font-medium">
              Classification Result
            </p>
            <p
              className={`text-2xl font-bold mt-1 ${
                isPneumonia ? "text-destructive" : "text-primary"
              }`}
            >
              {prediction}
            </p>
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Evaluation Metrics
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Accuracy", value: metrics.accuracy },
            { label: "Precision", value: metrics.precision },
            { label: "Recall", value: metrics.recall },
            { label: "F1 Score", value: metrics.f1_score },
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-card border border-border rounded-lg p-4"
            >
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                {metric.label}
              </p>
              <p className="text-2xl font-bold text-primary mt-2">
                {(metric.value * 100).toFixed(1)}%
              </p>
              <div className="mt-2 h-1 bg-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                  style={{ width: `${metric.value * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image gallery */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Image Analysis
        </h3>

        {/* Original image */}
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground mb-3">
            Original Image
          </p>
          <div className="bg-black/20 rounded-lg overflow-hidden border border-border">
            <img
              src={originalImage}
              alt="Original X-ray"
              className="w-full max-h-64 object-contain"
            />
          </div>
        </div>

        {/* DCGAN images */}
        <div className="mb-8">
          <p className="text-sm font-medium text-muted-foreground mb-3">
            DCGAN Generated Images
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dcganImages.map((image, idx) => (
              <div
                key={`dcgan-${idx}`}
                className="bg-black/20 rounded-lg overflow-hidden border border-border aspect-square"
              >
                <img
                  src={image}
                  alt={`DCGAN synthetic image ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* DDPM images */}
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-3">
            DDPM Generated Images
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ddpmImages.map((image, idx) => (
              <div
                key={`ddpm-${idx}`}
                className="bg-black/20 rounded-lg overflow-hidden border border-border aspect-square"
              >
                <img
                  src={image}
                  alt={`DDPM synthetic image ${idx + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
