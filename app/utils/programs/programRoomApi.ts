// utils/programRoomApi.ts
import { API_BASE_URL, getAccessToken } from "../account/auth";
import type { Program, TopicStatus } from "./programApi";

export interface SemesterRecord {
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

export interface LectureRecord {
  id: string;
  programId: string;
  semesterId: string;
  title: string;
  description: string;
  duration: string;
  status: TopicStatus;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TopicRecord {
  id: string;
  lectureId: string;
  title: string;
  description: string;
  duration: string;
  content?: unknown;
  audioUrl?: string | null;
  imageUrl?: string | null;
  videoUrl?: string | null;
  status: TopicStatus;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExamSessionRecord {
  id: string;
  userId: string;
  programId: string;
  semesterId: string;
  language: string;
  category: "PROGRAM" | "COURSES" | "RESEARCH" | "LIBRARY" | "CONSULTATION";
  format: "OBJECTIVE_ONLY" | "THEORY_ONLY" | "HYBRID" | "PRACTICAL_CODING";
  programName: string;
  semesterName: string;
  semesterNumber: number;
  lecturesLists: string;
  totalLectures: number;
  examName: string;
  totalQuestions: number;
  examDescription?: string | null;
  difficulty: "FOUNDATIONAL" | "STANDARD" | "HIGH_DISTINCTION";
  targetScore: number;
  timeLimitMinutes: number;
  status: "GENERATED" | "IN_PROGRESS" | "SUBMITTED" | "EVALUATED";
  startedAt?: string | null;
  submittedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProgramRoomData extends Program {
  activeSemester: SemesterRecord | null;
  semesterLectures: LectureRecord[];
  activeLecture: LectureRecord | null;
  activeLectureTopics: TopicRecord[];
  exams: ExamSessionRecord[];
  examSessions: ExamSessionRecord[];
}

export interface ProgramRoomResponse {
  success: boolean;
  data: ProgramRoomData;
  error?: string;
  message?: string;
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

export const programRoomApi = {
 
  async getRoomById(
    userId: string,
    programId: string
  ): Promise<ProgramRoomResponse> {
    return fetchWithAuth<ProgramRoomResponse>(
      `/programs/program/users/${userId}/programs/${programId}/main`,
      {
        method: "GET",
      },
      userId
    );
  },
};