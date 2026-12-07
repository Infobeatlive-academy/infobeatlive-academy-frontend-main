'use client';
import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  topicsApi,
  type Topic,
} from '@/app/utils/programs/topicsApi';
import { lecturesApi } from '@/app/utils/programs/lecturesApi';
import type {
  LectureRecord,
  ProgramRoomData,
  TopicRecord,
} from '@/app/utils/programs/programRoomApi';
import type { TopicStatus } from '@/app/utils/programs/programApi';
import {
  AcademicCapIcon,
  BookOpenIcon,
  CheckCircleIcon,
  ClockIcon,
  PlayIcon,
  SparklesIcon,
  ShieldCheckIcon,
  DocumentCheckIcon,
  ArrowPathIcon,
  QuestionMarkCircleIcon,
  XMarkIcon,
  ForwardIcon,
} from '@heroicons/react/24/outline';

export interface SidebarProps {
  roomData: ProgramRoomData | null;
  selectedLecture: LectureRecord | null;
  selectedTopic: TopicRecord | null;
  onSelectLecture: (lecture: LectureRecord | null) => void;
  onSelectTopic: (topic: TopicRecord | null) => void;
  onRefreshRoom: () => Promise<void> | void;
  onOpenQuestions?: () => void;
}

function formatLectureDate(dateStr?: string): string {
  if (!dateStr) return 'N/A';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatTopicStatusLabel(status: TopicStatus): string {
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

function renderTopicStatusIcon(status: TopicStatus, isCompleted: boolean) {
  if (isCompleted || status === 'completed') {
    return <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />;
  }
  if (status === 'in_progress') {
    return (
      <PlayIcon className="w-4 h-4 text-emerald-400 animate-pulse fill-emerald-400/20 shrink-0" />
    );
  }
  if (status === 'not_started') {
    return <ClockIcon className="w-4 h-4 text-amber-400 shrink-0" />;
  }
  return <ClockIcon className="w-4 h-4 text-zinc-500 shrink-0" />;
}

export const Sidebar: React.FC<SidebarProps> = ({
  roomData,
  selectedLecture,
  selectedTopic,
  onSelectTopic,
  onRefreshRoom,
  onOpenQuestions,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const activeLecture = selectedLecture ?? roomData?.activeLecture ?? null;
  const programId = roomData?.id ?? activeLecture?.programId ?? '';
  const lectureId = activeLecture?.id ?? '';

  const initialTopics: TopicRecord[] = useMemo(() => {
    if (!activeLecture) return [];
    if (
      roomData?.activeLecture &&
      activeLecture.id === roomData.activeLecture.id
    ) {
      return roomData.activeLectureTopics ?? [];
    }
    return [];
  }, [activeLecture, roomData]);

  const [topics, setTopics] = useState<TopicRecord[]>(initialTopics);
  const [isLoadingTopics, setIsLoadingTopics] = useState<boolean>(false);
  const [updatingTopicId, setUpdatingTopicId] = useState<string | null>(null);
  const [isRetakeMode, setIsRetakeMode] = useState<boolean>(false);
  const [retakeQueueIds, setRetakeQueueIds] = useState<string[]>([]);
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState<boolean>(false);
  const [isCompletingLecture, setIsCompletingLecture] = useState<boolean>(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Concurrency guard for sequential topic dispatch & status updates
  const transitionLockRef = useRef<boolean>(false);

  useEffect(() => {
    setTopics(initialTopics);
    setIsRetakeMode(false);
    setRetakeQueueIds([]);
    setActionError(null);
  }, [initialTopics, lectureId]);

  const syncTopicsFromServer = useCallback(async () => {
    if (!programId || !lectureId) return;
    setIsLoadingTopics(true);
    try {
      const res = await topicsApi.getAllByLecture(programId, lectureId, {
        page: 1,
        limit: 100,
      });
      setTopics((res.items ?? []) as unknown as TopicRecord[]);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to load lecture topics.'
      );
    } finally {
      setIsLoadingTopics(false);
    }
  }, [programId, lectureId]);

  useEffect(() => {
    if (programId && lectureId && initialTopics.length === 0) {
      syncTopicsFromServer();
    }
  }, [programId, lectureId, initialTopics.length, syncTopicsFromServer]);

  const completedCount = useMemo(
    () => topics.filter((t) => t.isCompleted || t.status === 'completed').length,
    [topics]
  );

  const progressPercent = useMemo(() => {
    if (topics.length === 0) return 0;
    return Math.min(100, Math.round((completedCount / topics.length) * 100));
  }, [completedCount, topics.length]);

  const allTopicsCompleted = useMemo(
    () => topics.length > 0 && completedCount === topics.length,
    [topics.length, completedCount]
  );

  const isLectureCompleted = Boolean(
    activeLecture?.isCompleted || activeLecture?.status === 'completed'
  );

  useEffect(() => {
    if (allTopicsCompleted && !isLectureCompleted && !isRetakeMode) {
      setIsCompletionModalOpen(true);
    }
  }, [allTopicsCompleted, isLectureCompleted, isRetakeMode]);

  /**
   * Marks a non-completed topic as `in_progress` via PATCH before sending to TextualLecturePanel.
   */
  const activateTopicInPanel = useCallback(
    async (targetTopic: TopicRecord, options?: { skipMarkInProgress?: boolean }) => {
      if (transitionLockRef.current) return;
      transitionLockRef.current = true;
      setActionError(null);

      try {
        const isAlreadyCompleted =
          targetTopic.isCompleted || targetTopic.status === 'completed';

        if (!options?.skipMarkInProgress && !isAlreadyCompleted && programId && lectureId) {
          setUpdatingTopicId(targetTopic.id);
          const updatedRes = await topicsApi.update(
            programId,
            lectureId,
            targetTopic.id,
            {
              status: 'in_progress',
              isCompleted: false,
            }
          );

          const updatedTopic = (updatedRes.data ?? {
            ...targetTopic,
            status: 'in_progress' as TopicStatus,
            isCompleted: false,
          }) as unknown as TopicRecord;

          setTopics((prev) =>
            prev.map((item) => (item.id === targetTopic.id ? updatedTopic : item))
          );
          onSelectTopic(updatedTopic);
        } else {
          onSelectTopic(targetTopic);
        }
      } catch (err) {
        setActionError(
          err instanceof Error ? err.message : 'Failed to activate topic.'
        );
      } finally {
        setUpdatingTopicId(null);
        transitionLockRef.current = false;
      }
    },
    [programId, lectureId, onSelectTopic]
  );

  /**
   * Advances to the next topic in sequence:
   * - If in retake mode, steps through `retakeQueueIds` one by one without forcing completed topics to `in_progress`.
   * - Otherwise, skips completed topics and picks the next `in_progress` or `not_started` topic.
   * - If none remain, opens the completion modal when lecture is not yet marked completed.
   */
  const handleAdvanceToNextTopic = useCallback(
    async (fromTopicId?: string) => {
      if (topics.length === 0) return;

      if (isRetakeMode && retakeQueueIds.length > 0) {
        const currentIdx = fromTopicId
          ? retakeQueueIds.indexOf(fromTopicId)
          : -1;
        const nextRetakeId = retakeQueueIds[currentIdx + 1];

        if (nextRetakeId) {
          const nextRetakeTopic = topics.find((t) => t.id === nextRetakeId);
          if (nextRetakeTopic) {
            await activateTopicInPanel(nextRetakeTopic, {
              skipMarkInProgress:
                nextRetakeTopic.isCompleted || nextRetakeTopic.status === 'completed',
            });
            return;
          }
        }

        setIsRetakeMode(false);
        setRetakeQueueIds([]);
        if (!isLectureCompleted) {
          setIsCompletionModalOpen(true);
        }
        return;
      }

      const startIndex = fromTopicId
        ? topics.findIndex((t) => t.id === fromTopicId) + 1
        : 0;

      const candidatePool = topics.slice(Math.max(0, startIndex));
      const nextActiveTopic =
        candidatePool.find((t) => !t.isCompleted && t.status === 'in_progress') ??
        candidatePool.find((t) => !t.isCompleted && t.status !== 'completed') ??
        topics.find((t) => !t.isCompleted && t.status === 'in_progress') ??
        topics.find((t) => !t.isCompleted && t.status !== 'completed') ??
        null;

      if (nextActiveTopic) {
        await activateTopicInPanel(nextActiveTopic);
      } else if (!isLectureCompleted) {
        setIsCompletionModalOpen(true);
      }
    },
    [topics, isRetakeMode, retakeQueueIds, isLectureCompleted, activateTopicInPanel]
  );

  const handleTopicClick = async (clickedTopic: TopicRecord) => {
    const isTopicCompleted =
      clickedTopic.isCompleted || clickedTopic.status === 'completed';

    // If lecture is already completed or in retake mode, allow direct selection
    if (isLectureCompleted || isRetakeMode) {
      await activateTopicInPanel(clickedTopic, {
        skipMarkInProgress: isTopicCompleted,
      });
      return;
    }

    // If lecture is NOT completed and user clicks a completed topic:
    // display that completed topic in TextualLecturePanel; when advancing, continue to remaining non-completed topics
    if (isTopicCompleted) {
      await activateTopicInPanel(clickedTopic, { skipMarkInProgress: true });
      return;
    }

    // Non-completed topic: mark in_progress and send to TextualLecturePanel
    await activateTopicInPanel(clickedTopic, { skipMarkInProgress: false });
  };

  const handleStartRetakeLecture = async () => {
    if (topics.length === 0) return;
    const queue = topics.map((t) => t.id);
    setRetakeQueueIds(queue);
    setIsRetakeMode(true);
    setIsCompletionModalOpen(false);
    await activateTopicInPanel(topics[0], {
      skipMarkInProgress: topics[0].isCompleted || topics[0].status === 'completed',
    });
  };

  const handleCompleteLecture = async () => {
    if (!programId || !lectureId) return;
    setIsCompletingLecture(true);
    setActionError(null);

    try {
      await lecturesApi.update(programId, lectureId, {
        status: 'completed',
        isCompleted: true,
      });
      setIsCompletionModalOpen(false);
      setIsRetakeMode(false);
      await onRefreshRoom();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to mark lecture as completed.'
      );
    } finally {
      setIsCompletingLecture(false);
    }
  };

  return (
    <aside
      className={`h-full flex flex-col justify-between overflow-y-auto select-none transition-colors ${
        isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'
      }`}
    >
      {/* Upper Content Stack */}
      <div className="p-4 space-y-5">
        {/* 1. Active Lecture Banner (Title + Created Date, No ID) */}
        <div
          className={`p-4 rounded-2xl border space-y-2.5 ${
            isDark
              ? 'bg-zinc-900/80 border-zinc-700'
              : 'bg-zinc-50 border-zinc-300 shadow-sm'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider 
            bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1"
            >
              <SparklesIcon className="w-3 h-3" />
              InfoBeatLive AI Faculty Lecture
            </span>

            {allTopicsCompleted && !isLectureCompleted && (
              <button
                type="button"
                onClick={() => setIsCompletionModalOpen(true)}
                className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-500 text-zinc-950 hover:bg-emerald-400 transition-colors"
              >
                Finish Lecture
              </button>
             )} 
          </div>

          <div>
            <h1 className="text-xs font-serif font-bold tracking-tight leading-snug">
              {activeLecture?.title || roomData?.title || 'Active Lecture'}
            </h1>
          </div>

          <div
            className="pt-1 flex items-center justify-between text-[10px] text-zinc-500 
          font-mono border-t border-zinc-700"
          >
            <span>Lecture Created</span>
            <span>{formatLectureDate(activeLecture?.createdAt)}</span>
          </div>
        </div>

        {/* 2. Lecture Topics Completion Progress Bar */}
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
              Lecture Progress
            </span>
            <span className="font-mono font-black text-emerald-400">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full h-2 bg-zinc-800/80 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all
               duration-500 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
            <span>{completedCount} Completed</span>
            <span>{topics.length - completedCount} Remaining</span>
          </div>
        </div>

        {actionError && (
          <div className="p-2.5 rounded-xl border border-red-500/40 bg-red-500/10 text-red-400 text-[11px] font-semibold">
            {actionError}
          </div>
        )}

        {/* 3. Scheduled Lecture Topics List */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[11px] font-black uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
              <AcademicCapIcon className="w-3.5 h-3.5 text-emerald-400" />
              Topics ({topics.length})
            </h3>
            <div className="flex items-center gap-2">
              {selectedTopic && (
                <button
                  type="button"
                  onClick={() => handleAdvanceToNextTopic(selectedTopic.id)}
                  className="text-[10px] font-mono font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5"
                  title="Send next topic in sequence"
                >
                  <span>Next</span>
                  <ForwardIcon className="w-3 h-3" />
                </button>
              )}
              <span className="text-[9px] font-mono text-zinc-500">Syllabus</span>
            </div>
          </div>

          {isLoadingTopics ? (
            <div className="space-y-1.5">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className={`h-14 rounded-xl border animate-pulse ${
                    isDark
                      ? 'bg-zinc-900/50 border-zinc-800'
                      : 'bg-zinc-100 border-zinc-200'
                  }`}
                />
              ))}
            </div>
          ) : topics.length === 0 ? (
            <div
              className={`p-4 rounded-xl border text-center text-[11px] ${
                isDark
                  ? 'bg-zinc-900/40 border-zinc-800 text-zinc-400'
                  : 'bg-zinc-50 border-zinc-200 text-zinc-600'
              }`}
            >
              No topics available for this lecture yet.
            </div>
          ) : (
            <div className="space-y-1.5">
              {topics.map((topic, index) => {
                const isSelected = selectedTopic?.id === topic.id;
                const isDone = topic.isCompleted || topic.status === 'completed';
                const isInProg = !isDone && topic.status === 'in_progress';
                const isUpdatingThis = updatingTopicId === topic.id;

                const highlightClasses = isSelected
                  ? isDark
                    ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200 ring-1 ring-emerald-500/40'
                    : 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/30'
                  : isInProg
                    ? isDark
                      ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-300'
                      : 'bg-emerald-50/60 border-emerald-400 text-emerald-900'
                    : isDone
                      ? isDark
                        ? 'bg-zinc-900/70 border-emerald-700/40 text-zinc-200 hover:border-emerald-600/60'
                        : 'bg-zinc-50 border-emerald-300/60 text-zinc-800 hover:bg-zinc-100'
                      : isDark
                        ? 'bg-zinc-900/50 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700 text-zinc-300'
                        : 'bg-white border-zinc-200 hover:bg-zinc-50 text-zinc-700';

                return (
                  <button
                    key={topic.id}
                    type="button"
                    disabled={isUpdatingThis}
                    onClick={() => handleTopicClick(topic)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5 group ${highlightClasses}`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isUpdatingThis ? (
                        <ArrowPathIcon className="w-4 h-4 text-emerald-400 animate-spin" />
                      ) : (
                        renderTopicStatusIcon(topic.status, topic.isCompleted)
                      )}
                    </div>

                    <div className="flex-1 space-y-0.5 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-mono font-extrabold text-emerald-400">
                          Topic {(index + 1).toString().padStart(2, '0')} •{' '}
                          {formatTopicStatusLabel(topic.status)}
                        </span>
                        <span className="text-[9px] font-mono text-emerald-400 shrink-0">
                          {topic.duration}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold truncate leading-tight">
                        {topic.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Lower Signature & Institutional Certification Footer */}
      <div className="p-4 pt-2 border-t border-zinc-800/40 space-y-3">
        <div
          className={`p-3 rounded-2xl border space-y-2 ${
            isDark
              ? 'bg-zinc-900/60 border-zinc-800'
              : 'bg-zinc-50 border-zinc-200'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1">
              <ShieldCheckIcon className="w-3.5 h-3.5" />
              AI Faculty Of Lectures
            </span>
            <DocumentCheckIcon className="w-3.5 h-3.5 text-zinc-500" />
          </div>

          <p className="text-[11px] font-semibold text-zinc-400 leading-snug">
            InfoBeatLive AI Lecture Room
          </p>

          <div className="pt-2 border-t border-zinc-800/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-[10px] text-emerald-400">
                <AcademicCapIcon className="w-3.5 h-3.5" />
              </div>
              <div className="text-[10px]">
                <p className="font-bold">InfoBeatLive Faculty Of Lectures</p>
                <p className="text-zinc-500 text-[9px]">
                  Structured AI breakdown and structure.
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-emerald-400 border border-zinc-700">
                VERIFIED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* All Topics Completed Modal: Retake Lecture | Ask Question | Complete Lecture */}
      {isCompletionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div
            className={`w-full max-w-md rounded-2xl border p-5 space-y-4 shadow-2xl ${
              isDark
                ? 'bg-zinc-950 border-zinc-700 text-zinc-100'
                : 'bg-white border-zinc-300 text-zinc-900'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono uppercase font-extrabold text-emerald-400">
                  All Lecture Topics Completed
                </span>
                <h4 className="text-sm font-black mt-0.5">
                  {activeLecture?.title || 'Lecture Ready for Completion'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsCompletionModalOpen(false)}
                className="p-1 rounded-lg border border-zinc-700 text-zinc-400 hover:text-zinc-200"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              You have completed all {topics.length} topics in this lecture.
              Choose whether to retake the lecture topics sequentially, ask a
              question about the lecture, or mark the lecture as completed.
            </p>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleStartRetakeLecture}
                className="w-full py-2.5 px-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <ArrowPathIcon className="w-4 h-4" />
                <span>Retake Lecture (Loop Through Topics)</span>
              </button>

              {onOpenQuestions && (
                <button
                  type="button"
                  onClick={() => {
                    setIsCompletionModalOpen(false);
                    onOpenQuestions();
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl border font-extrabold text-xs flex items-center justify-center gap-2 transition-all ${
                    isDark
                      ? 'bg-zinc-900 border-zinc-700 hover:bg-zinc-800 text-zinc-200'
                      : 'bg-zinc-100 border-zinc-300 hover:bg-zinc-200 text-zinc-800'
                  }`}
                >
                  <QuestionMarkCircleIcon className="w-4 h-4 text-emerald-400" />
                  <span>Ask Question</span>
                </button>
              )}

              <button
                type="button"
                disabled={isCompletingLecture}
                onClick={handleCompleteLecture}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-zinc-950 font-extrabold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <CheckCircleIcon className="w-4 h-4" />
                <span>
                  {isCompletingLecture
                    ? 'Completing Lecture...'
                    : 'Complete Lecture'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

