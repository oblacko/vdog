import { z } from "zod";

export const createVideoSchema = z.object({
  imageUrl: z.string().url("Invalid image URL"),
  prompt: z.string().min(10, "Prompt must be at least 10 characters").max(500, "Prompt must be less than 500 characters"),
  mode: z.enum(["normal", "fun", "custom", "spicy"]),
  aspectRatio: z.enum(["16:9", "9:16", "1:1", "4:3", "3:4"]),
  taskId: z.string().optional(),
  taskName: z.string().optional(),
  taskTag: z.string().optional(),
});

export const apiKeySchema = z.object({
  key: z.string().min(1, "API key is required"),
});

export const uploadImageSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 10 * 1024 * 1024,
    "File size must be less than 10MB"
  ).refine(
    (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
    "File must be an image (JPEG, PNG, or WEBP)"
  ),
});

export type CreateVideoInput = z.infer<typeof createVideoSchema>;
export type ApiKeyInput = z.infer<typeof apiKeySchema>;
export type UploadImageInput = z.infer<typeof uploadImageSchema>;
