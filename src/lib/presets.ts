import type { Preset } from "@/types";

export const PRESET_OPTIONS: Preset[] = [
  { value: "Custom", label: "Custom" },
  { value: "Instagram", label: "Instagram", width: 1080, height: 1080, category: "Social Media" },
  { value: "Instagram Story", label: "Instagram Story", width: 1080, height: 1920, category: "Social Media" },
  { value: "Facebook", label: "Facebook", width: 1200, height: 630, category: "Social Media" },
  { value: "Twitter", label: "Twitter", width: 1200, height: 675, category: "Social Media" },
  { value: "LinkedIn", label: "LinkedIn", width: 1200, height: 627, category: "Social Media" },
  { value: "YouTube Thumbnail", label: "YouTube Thumbnail", width: 1280, height: 720, category: "Video" },
  { value: "Banner", label: "Banner", width: 1200, height: 300, category: "Web" },
  { value: "Card", label: "Card", width: 400, height: 300, category: "Web" },
  { value: "Profile", label: "Profile", width: 300, height: 300, category: "Profile" },
  { value: "Small", label: "Small", width: 200, height: 200, category: "Preset Sizes" },
  { value: "Medium", label: "Medium", width: 400, height: 400, category: "Preset Sizes" },
  { value: "Large", label: "Large", width: 800, height: 600, category: "Preset Sizes" },
];
