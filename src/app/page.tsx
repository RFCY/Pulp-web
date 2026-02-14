"use client";

import { useImageProcessor } from "@/hooks/use-image-processor";
import { SettingsPanel } from "@/components/settings-panel";
import { DropZone } from "@/components/drop-zone";
import { ImageGrid } from "@/components/image-grid";
import { BatchToolbar } from "@/components/batch-toolbar";
import { downloadSingle } from "@/lib/downloads";
import { ChevronDown } from "lucide-react";
import type { ImageItem } from "@/types";

export default function Home() {
  const {
    images,
    settings,
    showDetails,
    isDropzoneCollapsed,
    isProcessing,
    selectedCount,
    addFiles,
    updateSettings,
    toggleSelect,
    removeSelected,
    clearAll,
    toggleDetails,
    setDropzoneCollapsed,
  } = useImageProcessor();

  const hasImages = images.length > 0;

  const handleDownload = (image: ImageItem) => {
    downloadSingle(image);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col max-w-[1200px] w-full mx-auto p-6">
        {/* Settings */}
        <SettingsPanel settings={settings} onSettingsChange={updateSettings} />

        {/* No images - show full drop zone */}
        {!hasImages && (
          <div className="flex-1 flex flex-col">
            <DropZone onDrop={addFiles} isProcessing={isProcessing} />
          </div>
        )}

        {/* Has images - show results */}
        {hasImages && (
          <div className="flex-1 flex flex-col">
            {/* Toolbar */}
            <BatchToolbar
              images={images}
              selectedCount={selectedCount}
              showDetails={showDetails}
              onToggleDetails={toggleDetails}
              onRemoveSelected={removeSelected}
              onClearAll={clearAll}
            />

            {/* Collapse/expand button */}
            <button
              onClick={() => setDropzoneCollapsed(!isDropzoneCollapsed)}
              className="flex items-center justify-center gap-2 w-full py-3 mb-4 bg-transparent border-none text-pulp-text-secondary text-sm cursor-pointer hover:text-white transition-colors"
            >
              {isDropzoneCollapsed ? "Add more files" : "Hide drop zone"}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isDropzoneCollapsed ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Collapsible drop zone */}
            {!isDropzoneCollapsed && (
              <div className="mb-6">
                <DropZone onDrop={addFiles} isProcessing={isProcessing} compact />
              </div>
            )}

            {/* Image Grid */}
            <ImageGrid
              images={images}
              showDetails={showDetails}
              onToggleSelect={toggleSelect}
              onDownload={handleDownload}
            />
          </div>
        )}
      </div>
    </div>
  );
}
