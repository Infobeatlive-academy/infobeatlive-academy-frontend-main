// utils/topicsApi.ts
import { API_BASE_URL, getAccessToken } from "../account/auth";
import type { PaginationMeta, TopicStatus } from "./programApi";

export type TopicDisplayType =
  | "DOCUMENT"
  | "TEXT"
  | "MARKDOWN"
  | "CODE"
  | "TABLE";

export interface TopicHeaderTiming {
  title: string;
  description: string;
  durationSeconds: number;
  startSecond: number;
  endSecond: number;
}

export interface TopicImageTiming {
  hasImage: boolean;
  prompt: string | null;
  caption: string;
  durationSeconds: number;
  startSecond: number;
  endSecond: number;
}

export interface TextDisplayBlockContent {
  title: string;
  subtitle: string;
  description: string;
}

export interface CodeDisplayBlockContent {
  title: string;
  description: string;
  language: string;
  coding: string;
}

export interface TableDisplayBlockContent {
  title: string;
  description: string;
  headers: string[];
  rows: string[][];
}

export interface MarkdownDisplayBlockContent {
  title: string;
  description: string;
  markdown: string;
}

export interface DocumentDisplayBlockContent {
  header: string;
  title: string;
  subtitle: string;
  description: string;
  underline: string;
  text: string;
  ul: string[];
  ol: string[];
  footer: string;
}

export interface TopicBlockTiming {
  order: number;
  durationSeconds: number;
  startSecond: number;
  endSecond: number;
}

export type TopicContentDisplayBlock =
  | (TopicBlockTiming & {
      display: "TEXT";
      TEXT: TextDisplayBlockContent;
    })
  | (TopicBlockTiming & {
      display: "CODE";
      CODE: CodeDisplayBlockContent;
    })
  | (TopicBlockTiming & {
      display: "TABLE";
      TABLE: TableDisplayBlockContent;
    })
  | (TopicBlockTiming & {
      display: "MARKDOWN";
      MARKDOWN: MarkdownDisplayBlockContent;
    })
  | (TopicBlockTiming & {
      display: "DOCUMENT";
      DOCUMENT: DocumentDisplayBlockContent;
    });

export interface TopicAudioTranscript {
  narrationScript: string;
  spokenOnlyCommentary: string;
}

export interface TopicContentJson {
  topicDurationMinutes: number;
  totalDurationSeconds: number;
  headerTiming: TopicHeaderTiming;
  imageTiming: TopicImageTiming | null;
  blocks: TopicContentDisplayBlock[];
  summary: string;
  conclusion: string;
  keyTakeaways: string[];
  audioTranscript: TopicAudioTranscript;
}

export interface Topic {
  id: string;
  lectureId: string;
  title: string;
  description: string;
  duration: string;
  content: TopicContentJson | null;
  audioUrl: string | null;
  imageUrl: string | null;
  videoUrl: string | null;
  status: TopicStatus;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTopicPayload {
  title: string;
  description: string;
  duration: string;
  content?: TopicContentJson | null;
  audioUrl?: string | null;
  imageUrl?: string | null;
  videoUrl?: string | null;
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface UpdateTopicPayload {
  title?: string;
  description?: string;
  duration?: string;
  content?: TopicContentJson | null;
  audioUrl?: string | null;
  imageUrl?: string | null;
  videoUrl?: string | null;
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface ListTopicsParams {
  status?: TopicStatus;
  isCompleted?: boolean;
  page?: number;
  limit?: number;
}

export interface TopicSingleResponse {
  success: boolean;
  message?: string;
  data: Topic;
}

export interface TopicListResponse {
  success: boolean;
  items: Topic[];
  pagination: PaginationMeta;
}

export interface TopicGenerateResponse {
  success: boolean;
  message?: string;
  data: Topic[];
}

export interface TopicDeleteResponse {
  success: boolean;
  data: {
    deleted: boolean;
    id: string;
  };
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAccessToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> | undefined),
  };

  if (options.body === undefined || options.body === null) {
    delete headers["Content-Type"];
  }

  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return { success: true } as unknown as T;
  }

  const rawText = await response.text();
  let data: any = null;

  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      const snippet = rawText.trim().replace(/\s+/g, " ").slice(0, 140);
      throw new Error(
        `Non-JSON response (HTTP ${response.status}) from ${url}: ${snippet}`
      );
    }
  }

  if (!response.ok || data?.status === "error" || data?.success === false) {
    const errorMessage =
      data?.error ||
      data?.message ||
      `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data as T;
}

function buildTopicsQueryString(params?: ListTopicsParams): string {
  if (!params) return "";
  const searchParams = new URLSearchParams();

  if (params.status) searchParams.set("status", params.status);
  if (params.isCompleted !== undefined) {
    searchParams.set("isCompleted", String(params.isCompleted));
  }
  if (params.page !== undefined) searchParams.set("page", String(params.page));
  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const topicsApi = {
  // POST /programs/:programId/lectures/:lectureId/topics/generate
  async generateForLecture(
    programId: string,
    lectureId: string
  ): Promise<TopicGenerateResponse> {
    return fetchWithAuth<TopicGenerateResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/generate`,
      {
        method: "POST",
      }
    );
  },

  async generateOneForLecture(
    programId: string,
    lectureId: string,
    payload: any
  ): Promise<TopicGenerateResponse> {
    return fetchWithAuth<TopicGenerateResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/generate/one`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },

  // POST /programs/:programId/lectures/:lectureId/topics
  async create(
    programId: string,
    lectureId: string,
    payload: CreateTopicPayload
  ): Promise<TopicSingleResponse> {
    return fetchWithAuth<TopicSingleResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/create`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },

  // GET /programs/:programId/lectures/:lectureId/topics
  async getAllByLecture(
    programId: string,
    lectureId: string,
    params?: ListTopicsParams
  ): Promise<TopicListResponse> {
    const qs = buildTopicsQueryString(params);
    return fetchWithAuth<TopicListResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/get-by-lecture${qs}`,
      {
        method: "GET",
      }
    );
  },

  // GET /programs/:programId/lectures/:lectureId/topics/:topicId
  async getById(
    programId: string,
    lectureId: string,
    topicId: string
  ): Promise<TopicSingleResponse> {
    return fetchWithAuth<TopicSingleResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/${topicId}/get-by-id`,
      {
        method: "GET",
      }
    );
  },

  async update(
    programId: string,
    lectureId: string,
    topicId: string,
    payload: UpdateTopicPayload
  ): Promise<TopicSingleResponse> {
    return fetchWithAuth<TopicSingleResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/${topicId}/patch`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    );
  },

  // DELETE /programs/:programId/lectures/:lectureId/topics/:topicId
  async delete(
    programId: string,
    lectureId: string,
    topicId: string
  ): Promise<TopicDeleteResponse> {
    return fetchWithAuth<TopicDeleteResponse>(
      `/programs/topics/programs/${programId}/lectures/${lectureId}/topics/${topicId}/delete`,
      {
        method: "DELETE",
      }
    );
  },
};