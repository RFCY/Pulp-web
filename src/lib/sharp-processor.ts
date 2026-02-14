import sharp from "sharp";
import type { OutputFormat } from "@/types";

interface ProcessOptions {
  format: OutputFormat;
  quality: number;
  maxWidth?: number;
  maxHeight?: number;
}

interface ProcessResult {
  buffer: Buffer;
  width: number;
  height: number;
}

export async function processImage(
  inputBuffer: Buffer,
  options: ProcessOptions
): Promise<ProcessResult> {
  let pipeline = sharp(inputBuffer);

  // Resize if dimensions specified
  if (options.maxWidth || options.maxHeight) {
    pipeline = pipeline.resize({
      width: options.maxWidth || undefined,
      height: options.maxHeight || undefined,
      fit: "inside",
      withoutEnlargement: true,
    });
  }

  // Apply format-specific settings
  switch (options.format) {
    case "jpeg":
      pipeline = pipeline.jpeg({
        quality: options.quality,
        progressive: true,
        mozjpeg: true,
      });
      break;
    case "png":
      pipeline = pipeline.png({
        quality: options.quality,
        palette: true,
        compressionLevel: 9,
      });
      break;
    case "webp":
      pipeline = pipeline.webp({
        quality: options.quality,
        effort: 4,
      });
      break;
    case "avif":
      pipeline = pipeline.avif({
        quality: options.quality,
        effort: 4,
      });
      break;
    case "tiff":
      pipeline = pipeline.tiff({
        quality: options.quality,
        compression: "lzw",
      });
      break;
  }

  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });

  return {
    buffer: data,
    width: info.width,
    height: info.height,
  };
}
