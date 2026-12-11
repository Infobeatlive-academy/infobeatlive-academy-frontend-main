// utils/semesterApi.ts
import { API_BASE_URL, getAccessToken } from "../account/auth";
import type { Program, TopicStatus } from "./programApi";

export interface Semester {
  id: string;
  programId: string;
  semesterNumber: number;
  title: string;
  description: string;
  totalLectures: number;
  coreLectures: string[];
  coreModules: string[];
  status: TopicStatus;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSemesterPayload {
  semesterNumber: number;
  title: string;
  description: string;
  totalLectures?: number;
  coreLectures: string[];
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface UpdateSemesterPayload {
  semesterNumber?: number;
  title?: string;
  description?: string;
  totalLectures?: number;
  coreLectures?: string[];
  coreModules?: string[];
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface SemesterSingleResponse {
  success: boolean;
  message?: string;
  data: Semester;
}

export interface SemesterListResponse {
  success: boolean;
  data: Semester[];
}

export interface SemesterDeleteResponse {
  success: boolean;
  data: {
    deleted: boolean;
    id: string;
  };
}

export interface RegenerateSemestersResponse {
  success: boolean;
  message?: string;
  data: Program | null;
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

export const semesterApi = {
  // POST /programs/:programId/semesters
  async create(
    programId: string,
    payload: CreateSemesterPayload
  ): Promise<SemesterSingleResponse> {
    return fetchWithAuth<SemesterSingleResponse>(
      `/programs/semester/programs/${programId}/semesters/create`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  },

  // POST /programs/:programId/semesters/generate
  async generate(programId: string): Promise<RegenerateSemestersResponse> {
    return fetchWithAuth<RegenerateSemestersResponse>(
      `/programs/semester/programs/${programId}/semesters/generate`,
      {
        method: "POST",
      }
    );
  },

  // GET /programs/:programId/semesters
  async getAllByProgram(programId: string): Promise<SemesterListResponse> {
    return fetchWithAuth<SemesterListResponse>(
      `/programs/semester/programs/${programId}/semesters/get-by-program`,
      {
        method: "GET",
      }
    );
  },

  // GET /programs/:programId/semesters/:semesterId
  async getById(
    programId: string,
    semesterId: string
  ): Promise<SemesterSingleResponse> {
    return fetchWithAuth<SemesterSingleResponse>(
      `/programs/semester/programs/${programId}/semesters/${semesterId}/get-by-id`,
      {
        method: "GET",
      }
    );
  },

  // PATCH /programs/:programId/semesters/:semesterId
  async update(
    programId: string,
    semesterId: string,
    payload: UpdateSemesterPayload
  ): Promise<SemesterSingleResponse> {
    return fetchWithAuth<SemesterSingleResponse>(
      `/programs/semester/programs/${programId}/semesters/${semesterId}/patch`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      }
    );
  },

  // DELETE /programs/:programId/semesters/:semesterId
  async delete(
    programId: string,
    semesterId: string
  ): Promise<SemesterDeleteResponse> {
    return fetchWithAuth<SemesterDeleteResponse>(
      `/programs/semester/programs/${programId}/semesters/${semesterId}/delete`,
      {
        method: "DELETE",
      }
    );
  },
};