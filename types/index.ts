import { VideoStatus } from "@prisma/client";

export type { VideoStatus };

export interface Video {
  id: string;
  imageUrl: string;
  videoUrl?: string | null;
  prompt: string;
  taskId: string;
  taskName: string;
  taskTag: string;
  aspectRatio: string;
  status: VideoStatus;
  mode: string;
  error?: string | null;
  createdAt: Date;
  updatedAt: Date;
  userId?: string | null;
}

export interface ApiKey {
  id: string;
  key: string;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface GenerateVideoParams {
  imageUrl: string;
  prompt: string;
  mode: "normal" | "fun" | "custom" | "spicy";
  aspectRatio: "16:9" | "9:16" | "1:1" | "4:3" | "3:4";
}

export interface TaskResponse {
  taskId: string;
  status: VideoStatus;
  message?: string;
}

export interface TaskStatusResponse {
  taskId: string;
  status: VideoStatus;
  videoUrl?: string;
  error?: string;
  progress?: number;
}
