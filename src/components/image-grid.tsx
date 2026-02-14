"use client";

import type { ImageItem } from "@/types";
import { ImageCard } from "./image-card";

interface ImageGridProps {
  images: ImageItem[];
  showDetails: boolean;
  onToggleSelect: (id: string) => void;
  onDownload: (image: ImageItem) => void;
}

export function ImageGrid({ images, showDetails, onToggleSelect, onDownload }: ImageGridProps) {
  if (images.length === 0) return null;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-6">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          showDetails={showDetails}
          onToggleSelect={onToggleSelect}
          onDownload={onDownload}
        />
      ))}
    </div>
  );
}
