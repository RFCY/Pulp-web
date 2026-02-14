export type OutputFormat = "jpeg" | "png" | "webp" | "avif" | "tiff";

export interface ProcessingSettings {
  format: OutputFormat;
  quality: number;
  maxWidth?: number;
  maxHeight?: number;
  preset: string;
}

export type ImageStatus = "pending" | "processing" | "done" | "error";

export interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  status: ImageStatus;
  selected: boolean;
  originalSize: number;
  filename: string;
  // Set after processing
  processedBlob?: Blob;
  processedUrl?: string;
  processedSize?: number;
  processedWidth?: number;
  processedHeight?: number;
  processingTimeMs?: number;
  outputFormat?: OutputFormat;
  error?: string;
}

export interface Preset {
  value: string;
  label: string;
  width?: number;
  height?: number;
  category?: string;
}
