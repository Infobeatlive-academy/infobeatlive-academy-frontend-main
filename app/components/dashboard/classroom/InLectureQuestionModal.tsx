'use client';
import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { useTheme } from '@/app/context/ThemeContext';
import { topicsApi } from '@/app/utils/programs/topicsApi';
import type {
  LectureRecord,
  ProgramRoomData,
  TopicRecord,
} from '@/app/utils/programs/programRoomApi';
import {
  XMarkIcon,
  PaperAirplaneIcon,
  LockClosedIcon,
  CheckCircleIcon,
  QuestionMarkCircleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

export interface StagedQuestion {
  text: string;
  audioBlobUrl?: string | null;
  attachedFile?: string | null;
  submittedAt?: string;
}

interface InLectureQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLectureOngoing: boolean;
  stagedQuestion: StagedQuestion | null;
  onSaveQuestion: (question: StagedQuestion) => void;
  roomData?: ProgramRoomData | null;
  activeLecture?: LectureRecord | null;
  activeTopic?: TopicRecord | null;
  onSelectTopic?: (topic: TopicRecord | null) => void;
  onRefreshRoom?: () => Promise<void> | void;
}

export const InLectureQuestionModal: React.FC<InLectureQuestionModalProps> = ({
  isOpen,
  onClose,
  isLectureOngoing,
  stagedQuestion,
  onSaveQuestion,
  roomData,
  activeLecture,
  activeTopic,
  onSelectTopic,
  onRefreshRoom,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [text, setText] = useState<string>(stagedQuestion?.text || '');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMessage(null);
      if (stagedQuestion?.text) {
        setText(stagedQuestion.text);
      }
    }
  }, [isOpen, stagedQuestion]);

  if (!isOpen) return null;

  const programId = roomData?.id ?? activeLecture?.programId ?? '';
  const lectureId = activeTopic?.lectureId ?? activeLecture?.id ?? '';

  const handleStageOrSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const savedQuestion: StagedQuestion = {
      text: trimmed,
      submittedAt: new Date().toLocaleTimeString(),
    };
    onSaveQuestion(savedQuestion);

    if (!programId || !lectureId) {
      onClose();
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const userId = Cookies.get('userId') ?? '';
      const response = await topicsApi.generateOneForLecture(
        programId,
        lectureId,
        {
          question: trimmed,
          text: trimmed,
          userId: userId || undefined,
          lectureId,
          activeTopicId: activeTopic?.id ?? null,
          activeTopicTitle: activeTopic?.title ?? null,
        }
      );

      const createdTopic = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

      if (createdTopic && onSelectTopic) {
        onSelectTopic(createdTopic as unknown as TopicRecord);
      }

      if (onRefreshRoom) {
        await onRefreshRoom();
      }

      setText('');
      onClose();
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Failed to generate topic answer for your question.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div
        className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
          isDark
            ? 'bg-zinc-950 border-zinc-700 text-zinc-100'
            : 'bg-white border-zinc-300 text-zinc-900'
        }`}
      >
        {/* Modal Title */}
        <div
          className={`px-4 py-2 border-b flex items-center justify-between ${
            isDark
              ? 'border-zinc-700 bg-zinc-900/50'
              : 'border-zinc-300 bg-zinc-50'
          }`}
        >
          <div className="flex items-center gap-2">
            <QuestionMarkCircleIcon className="w-6 h-6 text-emerald-500" />
            <h3 className="text-xs uppercase font-bold">
              InfoBeatLive Faculty Of Questions
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1 m-1 rounded-xl border border-zinc-700 hover:bg-zinc-800 disabled:opacity-50"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Real Classroom Protocol Lock Notice */}
          <div
            className={`p-4 rounded-2xl border text-xs space-y-1 text-white ${
              isLectureOngoing
                ? 'bg-amber-500 border-zinc-600'
                : 'bg-emerald-500 border-zinc-600'
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              {isLectureOngoing ? (
                <LockClosedIcon className="w-4 h-4" />
              ) : (
                <CheckCircleIcon className="w-4 h-4" />
              )}
              <span>
                {isLectureOngoing
                  ? 'Lecture in Progress • Instant Topic Answer'
                  : 'Lecture Ready • Instant Topic Answer'}
              </span>
            </div>
            <p className="text-[12px] font-bold opacity-90">
              Your question will generate a dedicated lecture topic with audio
              and structured blocks and open directly in the lecture panel.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-xs font-semibold text-red-400">
              {errorMessage}
            </div>
          )}

          {/* Textarea Input */}
          <textarea
            rows={6}
            value={text}
            disabled={isSubmitting}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your question regarding this lecture and topics..."
            className={`w-full p-3 rounded-2xl border text-xs focus:outline-none focus:border-emerald-500 ${
              isDark
                ? 'bg-zinc-900 border-zinc-700 text-zinc-200'
                : 'bg-zinc-50 border-zinc-300 text-zinc-800'
            }`}
          />

          {/* Submit Button */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              disabled={isSubmitting || !text.trim()}
              onClick={handleStageOrSubmit}
              className={`w-full flex justify-center px-5 py-3.5 rounded-xl font-bold text-sm items-center gap-2 shadow-lg transition-all disabled:opacity-60 ${
                isLectureOngoing
                  ? 'bg-amber-500 hover:bg-amber-400 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-50'
              }`}
            >
              {isSubmitting ? (
                <>
                  <ArrowPathIcon className="w-5 h-5 animate-spin" />
                  <span>Generating Topic Answer...</span>
                </>
              ) : (
                <>
                  <PaperAirplaneIcon className="w-5 h-5" />
                  <span>
                    {isLectureOngoing ? 'Stage & Generate Topic' : 'Send Question Now'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

