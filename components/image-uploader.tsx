"use client";

import React, { useCallback, useState } from "react";
import { Upload, X } from "lucide-react";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  disabled?: boolean;
}

export function ImageUploader({ onImageSelect, disabled = false }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      // Validate file type
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        alert("Please upload a JPG or PNG image");
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert("File size must be less than 10MB");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      setFileName(file.name);
      onImageSelect(file);
    },
    [onImageSelect]
  );

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragActive(false);

      if (disabled) return;

      const files = e.dataTransfer.files;
      if (files && files[0]) {
        handleFile(files[0]);
      }
    },
    [disabled, handleFile]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    setFileName("");
  };

  return (
    <div className="w-full">
      {!preview ? (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-lg p-8 transition-all ${
            isDragActive
              ? "border-primary bg-primary/10"
              : "border-border bg-card hover:border-primary/50"
          } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          <input
            type="file"
            accept=".jpg,.jpeg,.png"
            onChange={handleInputChange}
            disabled={disabled}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center gap-3">
            <Upload className="w-12 h-12 text-primary" />
            <div className="text-center">
              <p className="text-foreground font-semibold">
                Drag and drop your chest X-ray here
              </p>
              <p className="text-muted text-sm">or click to browse</p>
            </div>
            <p className="text-xs text-muted-foreground">
              JPG or PNG • Max 10MB
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden border border-border">
            <img
              src={preview}
              alt="Preview"
              className="w-full max-h-96 object-contain bg-black/20"
            />
          </div>
          <div className="flex items-center justify-between bg-card p-4 rounded-lg border border-border">
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{fileName}</p>
              <p className="text-xs text-muted-foreground">Ready for analysis</p>
            </div>
            <button
              onClick={clearPreview}
              disabled={disabled}
              className="p-2 hover:bg-card-foreground/10 rounded-lg transition-colors disabled:opacity-50"
              aria-label="Remove image"
            >
              <X className="w-5 h-5 text-muted" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
