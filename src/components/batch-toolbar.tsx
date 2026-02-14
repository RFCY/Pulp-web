"use client";

import type { ImageItem } from "@/types";
import { downloadSingle, downloadZip } from "@/lib/downloads";

interface BatchToolbarProps {
  images: ImageItem[];
  selectedCount: number;
  showDetails: boolean;
  onToggleDetails: () => void;
  onRemoveSelected: () => void;
  onClearAll: () => void;
}

export function BatchToolbar({
  images,
  selectedCount,
  showDetails,
  onToggleDetails,
  onRemoveSelected,
  onClearAll,
}: BatchToolbarProps) {
  const completedImages = images.filter((img) => img.status === "done" && img.processedBlob);
  const selectedCompleted = images.filter(
    (img) => img.selected && img.status === "done" && img.processedBlob
  );

  const handleSaveAll = async () => {
    if (completedImages.length === 0) return;
    if (completedImages.length === 1) {
      downloadSingle(completedImages[0]);
    } else {
      await downloadZip(completedImages);
    }
  };

  const handleSaveSelected = async () => {
    if (selectedCompleted.length === 0) return;
    if (selectedCompleted.length === 1) {
      downloadSingle(selectedCompleted[0]);
    } else {
      await downloadZip(selectedCompleted);
    }
  };

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center mb-6 gap-4">
      {/* Left: Save All + Show details */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleSaveAll}
          disabled={completedImages.length === 0}
          className="px-6 py-2 bg-white text-black rounded-md text-sm font-medium hover:opacity-90 active:opacity-80 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Save All ({completedImages.length})
        </button>
        <label className="inline-flex items-center gap-2 text-pulp-text-secondary cursor-pointer hover:text-white transition-colors">
          <input
            type="checkbox"
            checked={showDetails}
            onChange={onToggleDetails}
            className="appearance-none w-4 h-4 border-2 border-pulp-text-secondary rounded cursor-pointer transition-all relative
              checked:bg-white checked:border-white
              hover:border-white hover:bg-pulp-surface
              after:content-['✓'] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:text-black after:text-[10px] after:font-bold after:opacity-0 checked:after:opacity-100"
          />
          <span className="text-sm">Show details</span>
        </label>
      </div>

      {/* Center: Remove Selected + Save Selected */}
      <div className="flex gap-3">
        {selectedCount > 0 && (
          <>
            <button
              onClick={onRemoveSelected}
              className="px-4 py-2 bg-transparent text-pulp-error border-2 border-pulp-error rounded-md text-sm font-medium hover:bg-pulp-error hover:text-white transition-all"
            >
              Remove Selected ({selectedCount})
            </button>
            <button
              onClick={handleSaveSelected}
              disabled={selectedCompleted.length === 0}
              className="px-4 py-2 bg-transparent text-white border-2 border-white rounded-md text-sm font-medium hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Save Selected ({selectedCompleted.length})
            </button>
          </>
        )}
      </div>

      {/* Right: Clear All */}
      <div className="flex justify-end">
        <button
          onClick={onClearAll}
          className="px-4 py-2 bg-transparent text-white border-none text-sm cursor-pointer hover:opacity-80 hover:bg-pulp-surface rounded-md transition-all"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
