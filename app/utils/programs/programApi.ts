// utils/programApi.ts
import { API_BASE_URL, getAccessToken } from "../account/auth";

export type ProgramType =
  | "PROGRAM"
  | "COURSES"
  | "RESEARCH"
  | "LIBRARY"
  | "CONSULTATION";

export type AcademicLevel =
  | "K-12"
  | "DEGREE"
  | "MASTERS"
  | "PHD"
  | "BEGINNER"
  | "INTERMEDIATE"
  | "ADVANCED"
  | "WORKING"
  | "BUSINESS"
  | "ACADEMIC"
  | "LEARNING"
  | "RESEARCH";

export type TopicStatus =
  | "pending"
  | "not_started"
  | "in_progress"
  | "completed";

export interface ProgramSemesterItem {
  id: string;
  programId: string;
  semesterNumber: number;
  title: string;
  description: string;
  totalLectures: number;
  coreLectures: string[];
  status: TopicStatus;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  id: string;
  userId: string;
  programType: ProgramType;
  title: string;
  description: string;
  fieldOfStudy: string;
  purpose: string;
  level: AcademicLevel | string;
  language: string;
  careerBio?: string | null;
  duration?: string | null;
  completionPercentage: number;
  totalLectures: number;
  completedLectures: number;
  enrollmentDate: string;
  estimatedGraduationDate: string;
  status: TopicStatus;
  isCompleted: boolean;
  semesters?: ProgramSemesterItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProgramPayload {
  programType: ProgramType;
  title?: string;
  description?: string;
  fieldOfStudy: string;
  purpose: string;
  level: AcademicLevel;
  language: string;
  careerBio?: string;
  duration?: string;
}

export interface UpdateProgramPayload {
  programType?: ProgramType;
  title?: string;
  description?: string;
  fieldOfStudy?: string;
  purpose?: string;
  level?: AcademicLevel;
  language?: string;
  careerBio?: string | null;
  duration?: string | null;
  completionPercentage?: number;
  totalLectures?: number;
  completedLectures?: number;
  enrollmentDate?: string | Date;
  estimatedGraduationDate?: string | Date;
  status?: TopicStatus;
  isCompleted?: boolean;
}

export interface ListProgramsParams {
  programType?: ProgramType;
  level?: AcademicLevel;
  status?: TopicStatus;
  page?: number;
  limit?: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProgramSingleResponse {
  success: boolean;
  message?: string;
  data: Program;
}

export interface ProgramListResponse {
  success: boolean;
  items: Program[];
  pagination: PaginationMeta;
}

export interface ProgramDeleteResponse {
  success: boolean;
  data: {
    deleted: boolean;
    id: string;
  };
}

export class ApiError extends Error {
  status: number;
  code?: string;
  redirectUrl?: string;

  constructor(
    message: string,
    status: number,
    code?: string,
    redirectUrl?: string
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.redirectUrl = redirectUrl;
  }
}

async function fetchWithAuth<T>(
  endpoint: string,
  options: RequestInit = {},
  userId?: string
): Promise<T> {
  const token = getAccessToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(userId ? { "x-user-id": userId } : {}),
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

  // if (!response.ok || data.status === "error" || data.success === false) {
  //   const errorMessage =
  //     data.error ||
  //     data.message ||
  //     `Request failed with status ${response.status}`;
  //   throw new Error(errorMessage);
  // }

  if (!response.ok || data.status === "error" || data.success === false) {
    const errorMessage =
      data.error ||
      data.message ||
      `Request failed with status ${response.status}`;
    throw new ApiError(
      errorMessage,
      response.status,
      data.code,
      data.redirectUrl
    );
  }

  return data as T;
}

function buildProgramsQueryString(params?: ListProgramsParams): string {
  if (!params) return "";
  const searchParams = new URLSearchParams();

  if (params.programType) searchParams.set("programType", params.programType);
  if (params.level) searchParams.set("level", params.level);
  if (params.status) searchParams.set("status", params.status);
  if (params.page !== undefined) searchParams.set("page", String(params.page));
  if (params.limit !== undefined) searchParams.set("limit", String(params.limit));

  const query = searchParams.toString();
  return query ? `?${query}` : "";
}

export const programApi = {
  // POST /users/:userId/programs
  async create(
    userId: string,
    payload: CreateProgramPayload
  ): Promise<ProgramSingleResponse> {
    return fetchWithAuth<ProgramSingleResponse>(
      `/programs/program/users/${userId}/programs/create`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      userId
    );
  },

  // GET /users/:userId/programs
  async getAll(
    userId: string,
    params?: ListProgramsParams
  ): Promise<ProgramListResponse> {
    const qs = buildProgramsQueryString(params);
    return fetchWithAuth<ProgramListResponse>(
      `/programs/program/users/${userId}/programs/get-by-user-id${qs}`,
      {
        method: "GET",
      },
      userId
    );
  },

  // GET /users/:userId/programs/:programId
  async getById(
    userId: string,
    programId: string
  ): Promise<ProgramSingleResponse> {
    return fetchWithAuth<ProgramSingleResponse>(
      `/programs/program/users/${userId}/programs/${programId}/get-by-id`,
      {
        method: "GET",
      },
      userId
    );
  },

  // PATCH /users/:userId/programs/:programId
  async update(
    userId: string,
    programId: string,
    payload: UpdateProgramPayload
  ): Promise<ProgramSingleResponse> {
    return fetchWithAuth<ProgramSingleResponse>(
      `/programs/program/users/${userId}/programs/${programId}/patch`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
      userId
    );
  },

  // DELETE /users/:userId/programs/:programId
  async delete(
    userId: string,
    programId: string
  ): Promise<ProgramDeleteResponse> {
    return fetchWithAuth<ProgramDeleteResponse>(
      `/programs/program/users/${userId}/programs/${programId}/delete`,
      {
        method: "DELETE",
      },
      userId
    );
  },
};