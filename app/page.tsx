"use client";

import React, { useState } from "react";
import { ImageUploader } from "@/components/image-uploader";
import { ProcessingStepper } from "@/components/processing-stepper";
import { ResultsDisplay } from "@/components/results-display";
import { AlertCircle, RotateCcw } from "lucide-react";

interface AnalysisResult {
  original_image: string;
  dcgan_images: string[];
  ddpm_images: string[];
  prediction: string;
  metrics: {
    accuracy: number;
    precision: number;
    recall: number;
    f1_score: number;
  };
}

type AppState = "idle" | "processing" | "success" | "error";

export default function Page() {
  const [appState, setAppState] = useState<AppState>("idle");
  const [processingStep, setProcessingStep] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    setAppState("idle");
  };

  const simulateProcessing = async () => {
    if (!selectedFile) return;

    setAppState("processing");
    setErrorMessage("");
    setProcessingStep(0);

    try {
      // Simulate preprocessing step
      await new Promise((resolve) => setTimeout(resolve, 800));
      setProcessingStep(1);

      // Simulate DCGAN step
      await new Promise((resolve) => setTimeout(resolve, 800));
      setProcessingStep(2);

      // Simulate DDPM step
      await new Promise((resolve) => setTimeout(resolve, 800));
      setProcessingStep(3);

      // Send to backend API
      const formData = new FormData();
      formData.append("image", selectedFile);

      console.log("[v0] Starting API call to /api/analyze");
      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `API error: ${response.statusText}`
        );
      }

      const result = await response.json();
      console.log("[v0] Analysis result received:", result);

      setAnalysisResult(result);
      setProcessingStep(4);
      setAppState("success");
    } catch (error) {
      console.error("[v0] Error during analysis:", error);
      const message =
        error instanceof Error
          ? error.message
          : "An error occurred during analysis";
      setErrorMessage(message);
      setAppState("error");
    }
  };

  const handleReset = () => {
    setAppState("idle");
    setProcessingStep(0);
    setSelectedFile(null);
    setAnalysisResult(null);
    setErrorMessage("");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-balance">
            Medical Image AI System
          </h1>
          <p className="mt-2 text-muted-foreground text-balance">
            Advanced chest X-ray analysis with synthetic image generation and
            deep learning classification
          </p>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left column - Upload and processing */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Step 1: Upload Image
              </h2>
              <ImageUploader
                onImageSelect={handleImageSelect}
                disabled={appState === "processing"}
              />

              {selectedFile && appState !== "success" && (
                <button
                  onClick={simulateProcessing}
                  disabled={appState === "processing"}
                  className={`w-full mt-4 px-4 py-3 rounded-lg font-semibold transition-all ${
                    appState === "processing"
                      ? "bg-muted text-muted-foreground cursor-not-allowed"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95"
                  }`}
                >
                  {appState === "processing" ? "Analyzing..." : "Analyze Image"}
                </button>
              )}

              {appState === "success" && (
                <button
                  onClick={handleReset}
                  className="w-full mt-4 px-4 py-3 rounded-lg font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/90 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Analyze Another
                </button>
              )}
            </div>

            {/* Processing stepper */}
            {appState === "processing" && (
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Step 2: Processing
                </h2>
                <ProcessingStepper
                  currentStep={processingStep}
                  totalSteps={4}
                />
              </div>
            )}

            {/* Error state */}
            {appState === "error" && (
              <div className="bg-card border border-destructive/50 rounded-lg p-6">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-destructive">
                      Analysis Failed
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {errorMessage}
                    </p>
                    <button
                      onClick={handleReset}
                      className="mt-3 text-sm font-medium text-destructive hover:underline"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right column - Results */}
          <div className="md:col-span-2">
            {appState === "idle" && !selectedFile && (
              <div className="bg-card border border-border rounded-lg p-12 text-center">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">
                    Ready to analyze
                  </h3>
                  <p className="text-muted-foreground">
                    Upload a chest X-ray image to get started. The system will
                    generate synthetic images using DCGAN and DDPM models, then
                    classify the results using our trained CNN classifier.
                  </p>
                </div>
              </div>
            )}

            {appState === "processing" && (
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="space-y-4 text-center">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <div className="w-12 h-12 bg-primary rounded-full animate-pulse" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Analyzing Image
                  </h3>
                  <p className="text-muted-foreground">
                    Generating synthetic images and evaluating results...
                  </p>
                </div>
              </div>
            )}

            {appState === "success" && analysisResult && (
              <ResultsDisplay
                originalImage={analysisResult.original_image}
                dcganImages={analysisResult.dcgan_images}
                ddpmImages={analysisResult.ddpm_images}
                prediction={analysisResult.prediction}
                metrics={analysisResult.metrics}
              />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
