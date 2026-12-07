import React, { useState, useEffect } from 'react';
import {
  CreateExamSessionInput,
  ExamCategory,
  DifficultyLevel,
  CreateSessionResponse,
  examSessionApi,
} from '../../../utils/assessments/examSession';
import Cookies from 'js-cookie';
import { syncUpdateResponsesAndInvalidateCache } from '../settings/InvalidateCache';
import { useRouter } from 'next/navigation';


export function useCreateExamForm() {
  // Config & Localization
  const userId = Cookies.get('userId') || 'guest';
  const STORAGE_KEY = `exam_form_draft_${userId}`;

  // Helper to load initial state from localStorage
  const getSavedState = <T,>(key: string, defaultValue: T): T => {
    if (typeof window === 'undefined') return defaultValue;
    const saved = localStorage.getItem(`${STORAGE_KEY}_${key}`);
    if (saved !== null) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return defaultValue;
      }
    }
    return defaultValue;
  };

  const [language, setLanguage] = useState<string>(() => getSavedState('language', 'English'));
  const [category, setCategory] = useState<ExamCategory>(() => getSavedState('category', 'PROGRAM'));

  // Academic Form States
  const [examName, setExamName] = useState<string>(() => getSavedState('examName', ''));
  const [proExamName, setProExamName] = useState<string>(() => getSavedState('proExamName', ''));

  const [programName, setProgramName] = useState<string>(() => getSavedState('programName', ''));
  const [semesterName, setSemesterName] = useState<string>(() => getSavedState('semesterName', ''));
  const [semesterNumber, setSemesterNumber] = useState<number>(() => getSavedState('semesterNumber', 1));
  const [totalLectures, setTotalLectures] = useState<number>(() => getSavedState('totalLectures', 0));
  const [totalQuestions, setTotalQuestions] = useState<number>(() => getSavedState('totalQuestions', 30));

  const [targetScore, setTargetScore] = useState<string>(() => getSavedState('targetScore', '80%'));
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(() => getSavedState('difficulty', 'STANDARD'));
  const [examDescription, setExamDescription] = useState<string>(() => getSavedState('examDescription', ''));
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(() => getSavedState('timeLimitMinutes', 60));
  const [questionCountOverride, setQuestionCountOverride] = useState<number>(() => getSavedState('questionCountOverride', 30));

  // Status and Errors
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();

  // Auto-save form fields to localStorage in real-time
  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(`${STORAGE_KEY}_language`, JSON.stringify(language));
    localStorage.setItem(`${STORAGE_KEY}_category`, JSON.stringify(category));
    localStorage.setItem(`${STORAGE_KEY}_examName`, JSON.stringify(examName));
    localStorage.setItem(`${STORAGE_KEY}_proExamName`, JSON.stringify(proExamName));

    localStorage.setItem(`${STORAGE_KEY}_programName`, JSON.stringify(programName));
    localStorage.setItem(`${STORAGE_KEY}_semesterName`, JSON.stringify(semesterName));
    localStorage.setItem(`${STORAGE_KEY}_semesterNumber`, JSON.stringify(semesterNumber));
    localStorage.setItem(`${STORAGE_KEY}_totalLectures`, JSON.stringify(totalLectures));
    localStorage.setItem(`${STORAGE_KEY}_totalQuestions`, JSON.stringify(totalQuestions));
   
    localStorage.setItem(`${STORAGE_KEY}_targetScore`, JSON.stringify(targetScore));
    localStorage.setItem(`${STORAGE_KEY}_difficulty`, JSON.stringify(difficulty));
    localStorage.setItem(`${STORAGE_KEY}_examDescription`, JSON.stringify(examDescription));
    localStorage.setItem(`${STORAGE_KEY}_timeLimitMinutes`, JSON.stringify(timeLimitMinutes));
    localStorage.setItem(`${STORAGE_KEY}_questionCountOverride`, JSON.stringify(questionCountOverride));
  }, [
    language, category, examName, proExamName,  targetScore, difficulty, examDescription,
    programName, semesterName, semesterNumber, totalLectures, totalQuestions,
    timeLimitMinutes, questionCountOverride, STORAGE_KEY
  ]);

  const handleSubmit = async (
    e: React.FormEvent,
    onSubmitSuccess?: (response: CreateSessionResponse) => void
  ) => {
    e.preventDefault();
    setIsSubmitting(true);
    setApiError(null);


    const payload: CreateExamSessionInput = {
      userId: Cookies.get('userId') || 'DEFAULT_USER_ID',
      language,
      category,

      programName,
      semesterName,
      semesterNumber,
      totalLectures,

      examName: category === 'ACADEMIC' ? examName : proExamName,
      totalQuestions: Number(questionCountOverride) || 30,
      examDescription: examDescription || undefined,
      difficulty,
      targetScore: Number(targetScore) || 80,
      timeLimitMinutes: Number(timeLimitMinutes) || 60,
      questionCountOverride: Number(questionCountOverride) || 30,
    };

    try {
      const response = await examSessionApi.createSession(payload);

      // Wipe out cached draft data upon successful submission
      if (typeof window !== 'undefined') {
        const keysToRemove = [
          'language', 'category', 'examName', 'proExamName',
          'programName', 'semesterName', 'semesterNumber', 'totalLectures', 'totalQuestions',
          'targetScore', 'difficulty', 'examDescription', 'timeLimitMinutes', 'questionCountOverride'
        ];
        keysToRemove.forEach((key) => localStorage.removeItem(`${STORAGE_KEY}_${key}`));
      }

      if (onSubmitSuccess) {
        onSubmitSuccess(response);
      }

      syncUpdateResponsesAndInvalidateCache();
      router.push(`/dashboard/assessments/exams/${response.data.session.id}`);
    } catch (err: any) {
      console.error('Error creating exam session:', err);
      setApiError(`Failed to create exam session:${err}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    state: {
      language,
      category,
      examName,
      proExamName,

      programName,
      semesterName,
      semesterNumber,
      totalLectures,
      totalQuestions,

      targetScore,
      difficulty,
      examDescription,
      timeLimitMinutes,
      questionCountOverride,
      isSubmitting,
      apiError,
    },
    actions: {
      setLanguage,
      setCategory,
      setExamName,
      setProExamName,

      setProgramName,
      setSemesterName,
      setSemesterNumber,
      setTotalLectures,
      setTotalQuestions,
    
      setTargetScore,
      setDifficulty,
      setExamDescription,
      setTimeLimitMinutes,
      setQuestionCountOverride,
      handleSubmit,
    },
  };
}

