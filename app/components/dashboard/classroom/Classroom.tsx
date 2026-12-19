'use client';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { useTheme } from '@/app/context/ThemeContext';
import {
  programRoomApi,
  type ProgramRoomData,
  type LectureRecord,
  type TopicRecord,
  ApiError,
} from '@/app/utils/programs/programRoomApi';

import { LectureHeader } from './LectureHeader';
import { TopicLecturePanel } from './TopicLecturePanel';
import { Sidebar } from './Sidebar';

import { LectureOverviewModal } from './CourseOverviewModal';
import { InLectureQuestionModal } from './InLectureQuestionModal';
import { TopicsOverView } from './TopicsOverviewModel';
import { ExamsOverviewModal } from './ExamsOverViewModel';
import IsCreatingTopic from '../settings/CreatingTopic';

export interface StagedQuestion {
  text: string;
  audioBlobUrl?: string | null;
  attachedFile?: string | null;
  submittedAt?: string;
}

export default function LectureRoomPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const router = useRouter();

  const userId = Cookies.get('userId') ?? '';
  const params = useParams();
  const programId = params['program-id'] as string;

  // Room Data & Fetch State
  const [roomData, setRoomData] = useState<ProgramRoomData | null>(null);
  const [selectedLecture, setSelectedLecture] = useState<LectureRecord | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<TopicRecord | null>(null);
  const [isLoadingRoom, setIsLoadingRoom] = useState<boolean>(true);
  const [roomError, setRoomError] = useState<string | null>(null);

  // Resizable Split Panel Width State (Percentage representation for Left Panel on large screens)
  const [leftWidthPercent, setLeftWidthPercent] = useState<number>(25);
  const isDraggingRef = useRef<boolean>(false);

  // Classroom Live Status State
  const [isLectureOngoing, setIsLectureOngoing] = useState<boolean>(false);
  const [stagedQuestion, setStagedQuestion] = useState<StagedQuestion | null>(null);

  // Modal Visibility States
  const [isOverviewOpen, setIsOverviewOpen] = useState<boolean>(false);
  const [isTopicsOpen, setIsTopicsOpen] = useState<boolean>(false);
  const [isExamOpen, setIsExamOpen] = useState<boolean>(false);
  const [isQuestionsOpen, setIsQuestionsOpen] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(true);

  const fetchRoomData = useCallback(async () => {
    if (!userId || !programId) {
      setIsLoadingRoom(false);
      setRoomError(
        !userId
          ? 'User session is missing. Please sign in again.'
          : 'Program ID is missing.'
      );
      return;
    }

    setIsLoadingRoom(true);
    setRoomError(null);

    try {
      const response = await programRoomApi.getRoomById(userId, programId);
      const data = response.data;
      setRoomData(data);

      const initialLecture =
        data.activeLecture ?? data.semesterLectures[0] ?? null;
      setSelectedLecture(initialLecture);

      const initialTopic =
        data.activeLectureTopics.find((t) => t.status === 'in_progress') ??
        data.activeLectureTopics[0] ??
        null;
      setSelectedTopic(initialTopic);
    } catch (err) {
      const apiErr = err as Partial<ApiError> | undefined;
      const isPlanBlocked =
        apiErr?.status === 402 ||
        apiErr?.code === 'BILLING_EXPIRED' ||
        apiErr?.code === 'PLAN_HOURS_LIMIT_REACHED' ||
        Boolean(apiErr?.redirectUrl);

      if (isPlanBlocked) {
        const message =
          apiErr?.message ||
          'Your plan limit or billing cycle requires an upgrade. Redirecting to pricing...';
        setRoomError(message);

        const target = '/dashboard/pricing'; //apiErr?.redirectUrl ||
        try {
          const parsed = new URL(target, window.location.origin);
          if (parsed.origin === window.location.origin) {
            router.push(`${parsed.pathname}${parsed.search}`);
          } else {
            window.location.assign(parsed.toString());
          }
        } catch {
          router.push('/dashboard/pricing');
        }
        return;
      }

      setRoomError(
        err instanceof Error ? err.message : 'Failed to load lecture room.'
      );
    } finally {
      setIsLoadingRoom(false);
    }
    // }  catch (err) {
    //   setRoomError(
    //     err instanceof Error ? err.message : 'Failed to load lecture room.'
    //   );
    // } finally {
    //   setIsLoadingRoom(false);
    // }

  }, [userId, programId]);

  useEffect(() => {
    fetchRoomData();
  }, [fetchRoomData]);

  // Resizable Drag Event Handlers
  const handleMouseDown = () => {
    isDraggingRef.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const newPercent = (e.clientX / window.innerWidth) * 100;
      if (newPercent > 18 && newPercent < 50) {
        setLeftWidthPercent(newPercent);
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      className={`h-screen flex flex-col overflow-hidden font-sans ${
        isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-white text-zinc-900'
      }`} >

      <IsCreatingTopic
        onTopicCreated={fetchRoomData}
        onClose={() => setIsCreating(false)}
      />

      {/* Sticky Top Header Navigation */}
      <LectureHeader
        roomData={roomData}
        onOpenOverview={() => setIsOverviewOpen(true)}
        onOpenTopics={() => setIsTopicsOpen(true)}
        onOpenExamOverview={() => setIsExamOpen(true)}
        onOpenQuestions={() => setIsQuestionsOpen(true)}
        isLectureOngoing={isLectureOngoing}
        stagedQuestionsCount={stagedQuestion ? 1 : 0}
      />

      {/* Main Classroom Workspace Container */}
      <div className="flex-1 flex flex-row relative overflow-hidden">
        {isLoadingRoom ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center space-y-2">
              <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-semibold text-zinc-400">
                Loading lecture room, active semester, and topics...
              </p>
            </div>
          </div>
        ) : roomError ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div
              className={`max-w-md w-full p-6 rounded-2xl border space-y-4 ${
                isDark
                  ? 'bg-zinc-900/70 border-zinc-700 text-zinc-200'
                  : 'bg-zinc-50 border-zinc-300 text-zinc-800'
              }`}
            >
              <p className="text-xs font-bold text-red-400">{roomError}</p>
              <button
                type="button"
                onClick={fetchRoomData}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs"
              >
                Retry Loading Room
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Left Sidebar Panel (Hidden on max-xl screens / visible on lg screens and wider) */}
            <div
              className="hidden xl:block h-full border-r border-zinc-700 overflow-hidden shrink-0 max-xl:hidden"
              ref={(el) => {
                if (el && window.innerWidth >= 1024) {
                  el.style.width = `${leftWidthPercent}%`;
                } else if (el) {
                  el.style.width = '';
                }
              }}
            >
              <Sidebar
                roomData={roomData}
                selectedLecture={selectedLecture}
                selectedTopic={selectedTopic}
                onSelectLecture={setSelectedLecture}
                onSelectTopic={setSelectedTopic}
                onRefreshRoom={fetchRoomData}
                onOpenQuestions={() => setIsQuestionsOpen(true)}
              />
            </div>

            {/* Resizable Divider Drag Handle (Active only on lg screens and wider) */}
            <div
              onMouseDown={handleMouseDown}
              className="hidden lg:flex w-2 h-full bg-zinc-800/30 hover:bg-emerald-500/50 
              cursor-col-resize items-center justify-center transition-colors z-20 group shrink-0"
              title="Drag left/right to adjust sidebar width"
            >
              <div className="w-1 h-8 rounded-full bg-zinc-600 group-hover:bg-emerald-400" />
            </div>

            {/* Right Textual Lecture Panel */}
            <div
              className="w-full h-full overflow-hidden flex-1"
              ref={(el) => {
                if (el && window.innerWidth >= 1024) {
                  el.style.width = `${100 - leftWidthPercent}%`;
                } else if (el) {
                  el.style.width = '100%';
                }
              }}
            >
              <TopicLecturePanel
                roomData={roomData}
                activeLecture={selectedLecture}
                activeTopic={selectedTopic}
                topics={roomData?.activeLectureTopics ?? []}
                onSelectTopic={setSelectedTopic}
                onRefreshRoom={fetchRoomData}
                onLectureStatusChange={setIsLectureOngoing}
              />
            </div>
          </>
        )}
      </div>

      {/* Interactive Classroom Modals */}
      <LectureOverviewModal
        isOpen={isOverviewOpen}
        onClose={() => setIsOverviewOpen(false)}
        roomData={roomData}
        onRefreshRoom={fetchRoomData}
      />

      <TopicsOverView
        isOpen={isTopicsOpen}
        onClose={() => setIsTopicsOpen(false)}
        sideBar={ <Sidebar
        roomData={roomData}
        selectedLecture={selectedLecture}
        selectedTopic={selectedTopic}
        onSelectLecture={setSelectedLecture}
        onSelectTopic={setSelectedTopic}
        onRefreshRoom={fetchRoomData}
        onOpenQuestions={() => setIsQuestionsOpen(true)}/>}
      />

      <ExamsOverviewModal
        isOpen={isExamOpen}
        onClose={() => setIsExamOpen(false)}
        roomData={roomData}
        exams={roomData?.exams ?? []}
      />

      <InLectureQuestionModal
        isOpen={isQuestionsOpen}
        onClose={() => setIsQuestionsOpen(false)}
        isLectureOngoing={isLectureOngoing}
        stagedQuestion={stagedQuestion}
        onSaveQuestion={(q) => setStagedQuestion(q)}
        roomData={roomData}
        activeLecture={selectedLecture}
        activeTopic={selectedTopic}
        onSelectTopic={setSelectedTopic} 
        onRefreshRoom={fetchRoomData}
      />
    </div>
  );
}

