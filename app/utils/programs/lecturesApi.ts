// utils/lecturesApi.ts
import { API_BASE_URL, getAccessToken } from "../account/auth";
import type { PaginationMeta, TopicStatus } from "./programApi";
import type { TopicRecord } from "./programRoomApi";

export interface Lecture {
  id: string;
  programId: string;
  semesterId: string;
  title: string;
  description: string;
  duration: string;
  status: TopicStatus;
  isCompleted: boolean;
  topics?: TopicRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateLecturePayload {
  semesterId: string;
  title: string;
  description: string;
  duration?: string;
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface UpdateLecturePayload {
  title?: string;
  description?: string;
  duration?: string;
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface ListLecturesParams {
  semesterId?: string;
  status?: TopicStatus;
  isCompleted?: boolean;
  page?: number;
  limit?: number;
}

export interface LectureSingleResponse {
  success: boolean;
  message?: string;
  data: Lecture;
}

export interface LectureListResponse {
  success: boolean;
  items: Lecture[];
  pagination: PaginationMeta;
}

export interface LectureDeleteResponse {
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
  const token = getAccessToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return { success: true } as unknown as T;
  }

  const data = await response.json();

  if (!response.ok || data.status === "error" || data.success === false) {
    const errorMessage =
      data.error ||
      data.message ||
      `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data as T;
}

function buildLecturesQueryString(params?: ListLecturesParams): string {
  if (!params) return "";
  const searchParams = new URLSearchParams();

  if (params.semesterId) searchParams.set("semesterId", params.semesterId);
  if (params.status) searchParams.set("status", params.status);
  if (params.isCompleted !== undefined) {
    searchParams.set("isCompleted", String(params.isCompleted));
  }
  if (params.page !== undefined) searchParams.set("page", String(params.page));
  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const lecturesApi = {
  // POST /programs/:programId/lectures
  async create(
    programId: string,
    payload: CreateLecturePayload
  ): Promise<LectureSingleResponse> {
    return fetchWithAuth<LectureSingleResponse>(
      `/programs/lectures/programs/${programId}/lectures/create`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },

  // GET /programs/:programId/lectures
  async getAllByProgram(
    programId: string,
    params?: ListLecturesParams
  ): Promise<LectureListResponse> {
    const qs = buildLecturesQueryString(params);
    return fetchWithAuth<LectureListResponse>(
      `/programs/lectures/programs/${programId}/lectures/get-by-program${qs}`,
      {
        method: "GET",
      }
    );
  },

  // GET /programs/:programId/lectures/:lectureId
  async getById(
    programId: string,
    lectureId: string
  ): Promise<LectureSingleResponse> {
    return fetchWithAuth<LectureSingleResponse>(
      `/programs/lectures/programs/${programId}/lectures/${lectureId}/get-by-id`,
      {
        method: "GET",
      }
    );
  },

  // PATCH /programs/:programId/lectures/:lectureId
  async update(
    programId: string,
    lectureId: string,
    payload: UpdateLecturePayload
  ): Promise<LectureSingleResponse> {
    return fetchWithAuth<LectureSingleResponse>(
      `/programs/lectures/programs/${programId}/lectures/${lectureId}/patch`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    );
  },

  // DELETE /programs/:programId/lectures/:lectureId
  async delete(
    programId: string,
    lectureId: string
  ): Promise<LectureDeleteResponse> {
    return fetchWithAuth<LectureDeleteResponse>(
      `/programs/lectures/programs/${programId}/lectures/${lectureId}/delete`,
      {
        method: "DELETE",
      }
    );
  },
};