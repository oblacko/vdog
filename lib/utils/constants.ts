export const ASPECT_RATIOS = [
  { value: "16:9", label: "16:9 (Landscape)" },
  { value: "9:16", label: "9:16 (Portrait)" },
  { value: "1:1", label: "1:1 (Square)" },
  { value: "4:3", label: "4:3 (Classic)" },
  { value: "3:4", label: "3:4 (Portrait Classic)" },
] as const;

export const VIDEO_MODES = [
  { value: "normal", label: "Normal", description: "Standard video generation" },
  { value: "fun", label: "Fun", description: "Playful and creative style" },
  { value: "custom", label: "Custom", description: "Custom style based on prompt" },
  { value: "spicy", label: "Spicy", description: "High energy and dynamic" },
] as const;

export const PREDEFINED_TASKS = [
  {
    id: "nature",
    name: "Nature Scene",
    tag: "nature",
    description: "Transform nature images into dynamic videos",
    mode: "normal",
    prompt: "A serene nature scene with gentle movement",
  },
  {
    id: "urban",
    name: "Urban Life",
    tag: "urban",
    description: "Cityscapes and urban environments",
    mode: "normal",
    prompt: "A bustling urban environment with city life",
  },
  {
    id: "portrait",
    name: "Portrait Animation",
    tag: "portrait",
    description: "Animate portraits and people",
    mode: "normal",
    prompt: "A portrait with subtle natural movement",
  },
  {
    id: "abstract",
    name: "Abstract Art",
    tag: "abstract",
    description: "Abstract and artistic transformations",
    mode: "fun",
    prompt: "An abstract artistic scene with creative movement",
  },
  {
    id: "product",
    name: "Product Showcase",
    tag: "product",
    description: "Product demonstrations and showcases",
    mode: "normal",
    prompt: "A product showcase with smooth camera movement",
  },
  {
    id: "action",
    name: "Action Scene",
    tag: "action",
    description: "High-energy action sequences",
    mode: "spicy",
    prompt: "An action-packed scene with dynamic movement",
  },
] as const;

export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const POLLING_INTERVAL = 2000; // 2 seconds
export const MAX_POLLING_ATTEMPTS = 300; // 10 minutes max
