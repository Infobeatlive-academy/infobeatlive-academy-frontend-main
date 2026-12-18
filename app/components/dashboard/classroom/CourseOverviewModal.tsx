'use client';
import React, { useMemo, useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import type {
  LectureRecord,
  ProgramRoomData,
} from '@/app/utils/programs/programRoomApi';
import type { TopicStatus } from '@/app/utils/programs/programApi';
import {
  XMarkIcon,
  AcademicCapIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  PlayCircleIcon,
  ClockIcon,
  MinusCircleIcon,
  QueueListIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import { lecturesApi } from '@/app/utils/programs/lecturesApi';

interface CourseOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  roomData: ProgramRoomData | null;
  onRefreshRoom?: () => Promise<void> | void;
}

function formatEnrollmentDate(dateStr?: string): string {
  if (!dateStr) return 'N/A';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatStatusLabel(status: TopicStatus): string {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'in_progress':
      return 'In Progress';
    case 'not_started':
      return 'Not Started';
    case 'pending':
    default:
      return 'Pending';
  }
}

function renderLectureStatusIcon(status: TopicStatus, isCompleted: boolean) {
  if (isCompleted || status === 'completed') {
    return <CheckCircleIcon className="w-5 h-5 text-emerald-400 shrink-0" />;
  }
  if (status === 'in_progress') {
    return (
      <PlayCircleIcon className="w-5 h-5 text-emerald-400 animate-pulse shrink-0" />
    );
  }
  if (status === 'not_started') {
    return <ClockIcon className="w-5 h-5 text-amber-400 shrink-0" />;
  }
  return <MinusCircleIcon className="w-5 h-5 text-zinc-500 shrink-0" />;
}

export const LectureOverviewModal: React.FC<CourseOverviewModalProps> = ({
  isOpen,
  onClose,
  roomData,
  onRefreshRoom,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const lectures: LectureRecord[] = useMemo(
    () => roomData?.semesterLectures ?? [],
    [roomData]
  );


  const [retakingLectureId, setRetakingLectureId] = useState<string | null>(null);
  const { completedCount, remainingCount, progressPercentage } = useMemo(() => {
    const total = lectures.length;
    if (total === 0) {
      return {
        completedCount: 0,
        remainingCount: 0,
        progressPercentage: 0,
      };
    }

    const completed = lectures.filter(
      (lec) => lec.isCompleted || lec.status === 'completed'
    ).length;
    const remaining = Math.max(0, total - completed);
    const pct = Math.min(100, Math.round((completed / total) * 100));

    return {
      completedCount: completed,
      remainingCount: remaining,
      progressPercentage: pct,
    };
  }, [lectures]);

  const handleRetakeLecture = async (lecture: LectureRecord) => {
    const programId = roomData?.id ?? lecture.programId;
    if (!programId || retakingLectureId) return;

    setRetakingLectureId(lecture.id);
    try {
      await lecturesApi.update(programId, lecture.id, {
        status: 'in_progress',
        isCompleted: true,
      });
      await onRefreshRoom?.();
    } finally {
      setRetakingLectureId(null);
    }
  };

  if (!isOpen) return null;

  const activeSemesterTitle = roomData?.activeSemester
    ? `Semester ${roomData.activeSemester.semesterNumber} • ${roomData.activeSemester.title}`
    : 'Active Semester';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-lg">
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
          className={`px-4 py-2.5 border-b flex items-center justify-between gap-4 ${
            isDark
              ? 'border-zinc-700 bg-zinc-900/60'
              : 'border-zinc-300 bg-zinc-50'
          }`}
        >
          <span
            className={`text-xs px-3 py-1 rounded-full border uppercase font-bold ${
              isDark
                ? 'border-emerald-700 bg-emerald-950/50 text-emerald-400'
                : 'border-emerald-300 bg-emerald-50 text-emerald-600'
            }`}
          >
            InfoBeatLive AI Faculty Of Lectures
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lecture overview modal"
            className={`p-1.5 rounded-xl border transition-all ${
              isDark
                ? 'border-emerald-700 hover:bg-emerald-800 text-emerald-400 hover:text-white'
                : 'border-emerald-300 hover:bg-emerald-200 text-emerald-600'
            }`}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-3 sm:p-5 overflow-y-auto flex-1 space-y-4">
          {/* Field of Study & Enrollment Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 ${
                isDark
                  ? 'bg-zinc-900/60 border-zinc-700'
                  : 'bg-zinc-50 border-zinc-300'
              }`}
            >
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <AcademicCapIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  Field Of Study
                </p>
                <p className="text-sm font-black text-emerald-400">
                  {roomData?.fieldOfStudy || roomData?.title || 'N/A'}
                </p>
              </div>
            </div>

            <div
              className={`p-4 rounded-2xl border flex items-center gap-3 ${
                isDark
                  ? 'bg-zinc-900/60 border-zinc-700'
                  : 'bg-zinc-50 border-zinc-300'
              }`}
            >
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CalendarDaysIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  Official Enrollment Date
                </p>
                <p className="text-sm font-black text-emerald-400">
                  {formatEnrollmentDate(roomData?.enrollmentDate)}
                </p>
              </div>
            </div>
          </div>

          {/* Completed vs Remaining Lectures Progress Bar */}
          <div
            className={`p-3.5 rounded-2xl border space-y-2 ${
              isDark
                ? 'bg-zinc-900/40 border-zinc-700'
                : 'bg-zinc-50 border-zinc-300'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-zinc-400 flex items-center gap-1.5">
                <BookOpenIcon className="w-4 h-4 text-emerald-400" />
                Lectures Progress ({activeSemesterTitle})
              </span>
              <span className="font-mono font-black text-emerald-400">
                {progressPercentage}%
              </span>
            </div>

            <div className="w-full h-2 bg-zinc-800/80 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-emerald-500 to-teal-400 transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
              <span>{completedCount} Completed</span>
              <span>{remainingCount} Non-Completed</span>
            </div>
          </div>

          {/* Lectures List */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <QueueListIcon className="w-4 h-4" />
                {lectures.length} Total Lectures in Semester
              </h3>
              <span className="text-[10px] font-mono text-zinc-500">
                {activeSemesterTitle}
              </span>
            </div>

            {lectures.length === 0 ? (
              <div
                className={`p-6 rounded-2xl border text-center text-xs font-medium ${
                  isDark
                    ? 'bg-zinc-900/40 border-zinc-700 text-zinc-400'
                    : 'bg-zinc-50 border-zinc-300 text-zinc-600'
                }`}
              >
                No lectures available for the active semester yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lectures.map((lecture) => {
                  
                  const isInProgress = lecture.status === 'in_progress'; //!lecture.isCompleted && 
                  
                  const isDone = lecture.status === 'completed'; //lecture.isCompleted || 

                  return (
                    <div
                      key={lecture.id}
                      className={`p-3.5 rounded-2xl border flex items-start justify-between gap-3 transition-all ${
                        isInProgress
                          ? isDark
                            ? 'bg-emerald-950/30 border-emerald-500 ring-2 ring-emerald-500/30 shadow-lg shadow-emerald-500/10'
                            : 'bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/20 shadow-sm'
                          : isDark
                            ? 'bg-zinc-900 border-zinc-700'
                            : 'bg-zinc-50 border-zinc-300 shadow-sm'
                      }`}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                              isInProgress
                                ? 'bg-emerald-500 text-zinc-950'
                                : isDone
                                  ? 'bg-emerald-500/15 text-emerald-400'
                                  : 'bg-zinc-800 text-zinc-300'
                            }`}
                          >
                            {formatStatusLabel(lecture.status)}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-400">
                            {lecture.duration} mins
                          </span>
                        </div>

                        <p className="text-xs font-bold leading-snug">
                          {lecture.title}
                        </p>

                        {isDone && (
                          <button
                            type="button"
                            disabled={retakingLectureId === lecture.id}
                            onClick={() => handleRetakeLecture(lecture)}
                            className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all disabled:opacity-50 ${
                              isDark
                                ? 'border-emerald-600/60 bg-emerald-950/60 text-emerald-300 hover:bg-emerald-900/70'
                                : 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            <ArrowPathIcon
                              className={`w-3.5 h-3.5 ${
                                retakingLectureId === lecture.id ? 'animate-spin' : ''
                              }`}
                            />
                            <span>
                              {retakingLectureId === lecture.id
                                ? 'Updating...'
                                : 'Retake Lecture'}
                            </span>
                          </button>
                        )}

                      </div>

                      {renderLectureStatusIcon(
                        lecture.status,
                        lecture.isCompleted
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

