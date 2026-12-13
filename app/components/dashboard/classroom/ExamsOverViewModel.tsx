'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useTheme } from '@/app/context/ThemeContext';
import type {
  ExamSessionRecord,
  ProgramRoomData,
} from '@/app/utils/programs/programRoomApi';
import {
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ArrowRightCircleIcon,
  DocumentCheckIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';

interface ExamsOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomData: ProgramRoomData | null;
  exams?: ExamSessionRecord[];
}

export const ExamsOverviewModal: React.FC<ExamsOverviewModalProps> = ({
  isOpen,
  onClose,
  roomData,
  exams: propExams,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [isCompletedExamsOpen, setIsCompletedExamsOpen] = useState<boolean>(false);

  const examSessions: ExamSessionRecord[] = useMemo(
    () => propExams ?? roomData?.exams ?? roomData?.examSessions ?? [],
    [propExams, roomData]
  );

  const activeSemesterNumber = roomData?.activeSemester?.semesterNumber ?? 1;
  const isProgramCompleted = Boolean(roomData?.isCompleted);

  const { activeAndUpcomingExams, completedExams } = useMemo(() => {
    const active: ExamSessionRecord[] = [];
    const completed: ExamSessionRecord[] = [];

    for (const exam of examSessions) {
      if (exam.status === 'EVALUATED') {
        completed.push(exam);
      } else {
        active.push(exam);
      }
    }

    return {
      activeAndUpcomingExams: active,
      completedExams: completed,
    };
  }, [examSessions]);

  if (!isOpen) return null;

  const isSemesterEligible = (exam: ExamSessionRecord): boolean => {
    if (isProgramCompleted) return true;
    return exam.semesterNumber <= activeSemesterNumber;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-lg">
      <div
        className={`w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col 
        max-h-[92vh] sm:max-h-[88vh] transition-all ${
          isDark
            ? 'bg-zinc-950 border-zinc-700 text-zinc-100'
            : 'bg-white border-zinc-300 text-zinc-900'
        }`}
      >
        {/* Top Modal Header */}
        <div
          className={`px-4 py-2 border-b flex items-center justify-between gap-4 ${
            isDark
              ? 'border-zinc-700 bg-zinc-900/60'
              : 'border-zinc-300 bg-zinc-50'
          }`}
        >
          <span
            className={`text-xs px-3 py-1 rounded-full border uppercase font-bold ${
              isDark
                ? 'border-emerald-700 bg-emerald-950/60 text-emerald-400'
                : 'border-emerald-300 bg-emerald-100 text-emerald-600'
            }`}
          >
            InfoBeatLive Faculty Of Examinations
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close examinations modal"
            className={`p-1.5 rounded-xl border transition-all ${
              isDark
                ? 'border-emerald-700 hover:bg-emerald-800 text-emerald-400 hover:text-white'
                : 'border-emerald-300 hover:bg-emerald-200 text-emerald-600'
            }`}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {activeAndUpcomingExams.length === 0 ? (
            <div
              className={`p-6 rounded-2xl border text-center text-xs font-medium ${
                isDark
                  ? 'bg-zinc-900/60 border-zinc-700 text-zinc-400'
                  : 'bg-zinc-50 border-zinc-300 text-zinc-600'
              }`}
            >
              No active or upcoming exams are available for this program right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeAndUpcomingExams.map((exam) => {
                const isInProgress = exam.status === 'IN_PROGRESS';
                const isGenerated = exam.status === 'GENERATED';
                const canTakeExam =
                  (isInProgress || isGenerated) && isSemesterEligible(exam);

                return (
                  <div
                    key={exam.id}
                    className={`p-4 rounded-2xl border space-y-3 flex flex-col justify-between ${
                      isDark
                        ? 'bg-zinc-900/80 border-zinc-700'
                        : 'bg-white border-zinc-300 shadow-md'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
                          {exam.category}
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-400">
                          {exam.timeLimitMinutes} mins
                        </span>
                      </div>

                      <h4 className="text-sm font-bold leading-snug">
                        {exam.semesterName}
                      </h4>

                      <div
                        className={`grid grid-cols-3 gap-2 pt-1 text-[11px] font-mono ${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-xl border ${
                            isDark
                              ? 'bg-zinc-950/70 border-zinc-800'
                              : 'bg-zinc-50 border-zinc-200'
                          }`}
                        >
                          <span className="block text-[9px] uppercase text-zinc-500">
                            Semester
                          </span>
                          <span className="font-bold">#{exam.semesterNumber}</span>
                        </div>

                        <div
                          className={`p-2 rounded-xl border ${
                            isDark
                              ? 'bg-zinc-950/70 border-zinc-800'
                              : 'bg-zinc-50 border-zinc-200'
                          }`}
                        >
                          <span className="block text-[9px] uppercase text-zinc-500">
                            Questions
                          </span>
                          <span className="font-bold">{exam.totalQuestions}</span>
                        </div>

                        <div
                          className={`p-2 rounded-xl border ${
                            isDark
                              ? 'bg-zinc-950/70 border-zinc-800'
                              : 'bg-zinc-50 border-zinc-200'
                          }`}
                        >
                          <span className="block text-[9px] uppercase text-zinc-500">
                            Target
                          </span>
                          <span className="font-bold">{exam.targetScore}%</span>
                        </div>
                      </div>
                    </div>

                    {canTakeExam ? (
                    <button>
                      <Link
                        href={`/dashboard/assessments/exams/${exam.id}`}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        onClick={onClose}
                        className="w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center 
                        justify-center gap-2 transition-all bg-emerald-500 hover:bg-emerald-400
                        text-zinc-950 shadow-lg">
                        <ArrowRightCircleIcon className="w-4 h-4 shrink-0" />
                        <span>
                          {isInProgress
                            ? 'Continue Exam in Progress'
                            : 'Start Semester Examination'}
                        </span>
                      </Link>
                    </button>

                    ) : (
                      <button
                        type="button"
                        disabled
                        className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center 
                        justify-center gap-2 cursor-not-allowed opacity-70 ${
                          isDark
                            ? 'bg-zinc-800 text-zinc-400'
                            : 'bg-zinc-200 text-zinc-600'
                        }`}
                      >
                        <LockClosedIcon className="w-4 h-4 shrink-0" />
                        <span>
                          {exam.status === 'SUBMITTED'
                            ? 'Examination Submitted for Grading'
                            : 'You must complete that semester before taking it'}
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Dropdown Section: Evaluated / Completed Exams */}
          <div
            className={`rounded-2xl border overflow-hidden transition-all ${
              isDark
                ? 'bg-zinc-900/50 border-zinc-700'
                : 'bg-zinc-50 border-zinc-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setIsCompletedExamsOpen(!isCompletedExamsOpen)}
              className="w-full p-4 flex items-center justify-between text-left text-xs font-bold"
            >
              <div className="flex items-center gap-2">
                <DocumentCheckIcon className="w-4 h-4 text-emerald-400" />
                <span>
                  View Completed Exams ({completedExams.length})
                </span>
              </div>
              {isCompletedExamsOpen ? (
                <ChevronUpIcon className="w-4 h-4" />
              ) : (
                <ChevronDownIcon className="w-4 h-4" />
              )}
            </button>

            {isCompletedExamsOpen && (
              <div
                className={`p-4 border-t space-y-3 ${
                  isDark
                    ? 'border-zinc-700 bg-zinc-950/60'
                    : 'border-zinc-300 bg-white'
                }`}
              >
                {completedExams.length === 0 ? (
                  <p className="text-xs text-zinc-500 text-center py-2">
                    No evaluated exams yet.
                  </p>
                ) : (
                  completedExams.map((exam) => (
                    <div
                      key={exam.id}
                      className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isDark
                          ? 'bg-zinc-900 border-zinc-700'
                          : 'bg-zinc-50 border-zinc-300'
                      }`}
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-bold">{exam.semesterName}</p>
                        <p className="text-[11px] text-zinc-400 font-mono">
                          Semester #{exam.semesterNumber} • {exam.totalQuestions} Questions •{' '}
                          {exam.timeLimitMinutes} mins
                        </p>
                      </div>

                      <Link
                        href={`/dashboard/assessments/reports/${exam.id}`}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        onClick={onClose}
                        className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 shrink-0 transition-all"
                      >
                        <span>See Result</span>
                        <ArrowRightCircleIcon className="w-4 h-4" />
                      </Link>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

