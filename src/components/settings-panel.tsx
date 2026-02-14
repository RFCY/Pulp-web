"use client";

import type { ProcessingSettings, OutputFormat } from "@/types";
import { FORMAT_OPTIONS, FORMAT_QUALITY_DEFAULTS } from "@/lib/constants";
import { PRESET_OPTIONS } from "@/lib/presets";

interface SettingsPanelProps {
  settings: ProcessingSettings;
  onSettingsChange: (settings: ProcessingSettings) => void;
}

export function SettingsPanel({ settings, onSettingsChange }: SettingsPanelProps) {
  const handleFormatChange = (format: OutputFormat) => {
    onSettingsChange({
      ...settings,
      format,
      quality: FORMAT_QUALITY_DEFAULTS[format],
    });
  };

  const handleQualityChange = (value: string) => {
    const quality = parseInt(value, 10);
    if (!isNaN(quality)) {
      onSettingsChange({
        ...settings,
        quality: Math.max(1, Math.min(100, quality)),
      });
    }
  };

  const handleWidthChange = (value: string) => {
    const width = value === "" ? undefined : parseInt(value, 10);
    onSettingsChange({
      ...settings,
      maxWidth: width,
      preset: "Custom",
    });
  };

  const handleHeightChange = (value: string) => {
    const height = value === "" ? undefined : parseInt(value, 10);
    onSettingsChange({
      ...settings,
      maxHeight: height,
      preset: "Custom",
    });
  };

  const handlePresetChange = (presetValue: string) => {
    const preset = PRESET_OPTIONS.find((p) => p.value === presetValue);
    if (preset) {
      onSettingsChange({
        ...settings,
        preset: preset.value,
        maxWidth: preset.width,
        maxHeight: preset.height,
      });
    }
  };

  // Group presets by category
  const categories = PRESET_OPTIONS.reduce<Record<string, typeof PRESET_OPTIONS>>((acc, preset) => {
    const cat = preset.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(preset);
    return acc;
  }, {});

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-8">
      {/* Format */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-pulp-text-muted">Format</label>
        <select
          value={settings.format}
          onChange={(e) => handleFormatChange(e.target.value as OutputFormat)}
          className="h-12 w-[100px] rounded-lg bg-pulp-surface px-4 pr-10 text-sm text-pulp-text-secondary border-none cursor-pointer hover:bg-pulp-surface-hover focus:outline-none focus:ring-2 focus:ring-pulp-accent/50 appearance-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.8)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "calc(100% - 12px) center",
            backgroundSize: "12px",
          }}
        >
          {FORMAT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Quality */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-pulp-text-muted">Quality</label>
        <div className="relative">
          <input
            type="number"
            min={1}
            max={100}
            value={settings.quality}
            onChange={(e) => handleQualityChange(e.target.value)}
            className="h-12 w-[100px] rounded-lg bg-pulp-surface px-4 pr-8 text-sm text-pulp-text-secondary border-none hover:bg-pulp-surface-hover focus:outline-none focus:ring-2 focus:ring-pulp-accent/50"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-pulp-text-muted pointer-events-none">
            %
          </span>
        </div>
      </div>

      {/* Max Width */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-pulp-text-muted">Max Width</label>
        <input
          type="number"
          min={0}
          max={8000}
          placeholder="Auto"
          value={settings.maxWidth ?? ""}
          onChange={(e) => handleWidthChange(e.target.value)}
          className="h-12 w-[100px] rounded-lg bg-pulp-surface px-4 text-sm text-pulp-text-secondary border-none hover:bg-pulp-surface-hover focus:outline-none focus:ring-2 focus:ring-pulp-accent/50 placeholder:text-pulp-text-muted"
        />
      </div>

      {/* Max Height */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-pulp-text-muted">Max Height</label>
        <input
          type="number"
          min={0}
          max={8000}
          placeholder="Auto"
          value={settings.maxHeight ?? ""}
          onChange={(e) => handleHeightChange(e.target.value)}
          className="h-12 w-[100px] rounded-lg bg-pulp-surface px-4 text-sm text-pulp-text-secondary border-none hover:bg-pulp-surface-hover focus:outline-none focus:ring-2 focus:ring-pulp-accent/50 placeholder:text-pulp-text-muted"
        />
      </div>

      {/* Preset */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-pulp-text-muted">Preset Size</label>
        <select
          value={settings.preset}
          onChange={(e) => handlePresetChange(e.target.value)}
          className="h-12 w-[140px] rounded-lg bg-pulp-surface px-4 pr-10 text-sm text-pulp-text-secondary border-none cursor-pointer hover:bg-pulp-surface-hover focus:outline-none focus:ring-2 focus:ring-pulp-accent/50 appearance-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.8)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "calc(100% - 12px) center",
            backgroundSize: "12px",
          }}
        >
          <option value="Custom">Custom</option>
          {Object.entries(categories).map(([category, presets]) =>
            category === "Other" ? null : (
              <optgroup key={category} label={category}>
                {presets.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </optgroup>
            )
          )}
        </select>
      </div>
    </div>
  );
}
