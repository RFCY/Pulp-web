import { downloadZip as createZip } from "client-zip";
import type { ImageItem } from "@/types";

export function downloadSingle(image: ImageItem) {
  if (!image.processedBlob) return;

  const url = URL.createObjectURL(image.processedBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = image.filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function downloadZip(images: ImageItem[]) {
  const files = images
    .filter((img) => img.processedBlob)
    .map((img) => ({
      name: img.filename,
      input: img.processedBlob!,
    }));

  if (files.length === 0) return;

  const blob = await createZip(files).blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pulp-compressed.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
