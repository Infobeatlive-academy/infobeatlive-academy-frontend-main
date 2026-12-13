'use client';
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  topicsApi,
  type TopicContentJson,
} from '@/app/utils/programs/topicsApi';
import type {
  LectureRecord,
  ProgramRoomData,
  TopicRecord,
} from '@/app/utils/programs/programRoomApi';
import {
  TopicHeaderSection,
  TopicMediaSection,
  TextBlockView,
  DocumentBlockView,
  MarkdownBlockView,
  CodeBlockView,
  TableBlockView,
} from './TopicDisplayBlocks';
import {
  PlayIcon,
  PauseIcon,
  CheckCircleIcon,
  SpeakerWaveIcon,
  SparklesIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';

export interface TextualLecturePanelProps {
  roomData: ProgramRoomData | null;
  activeLecture: LectureRecord | null;
  activeTopic: TopicRecord | null;
  topics: TopicRecord[];
  onSelectTopic: (topic: TopicRecord | null) => void;
  onRefreshRoom: () => Promise<void> | void;
  onLectureStatusChange?: (ongoing: boolean) => void;
}

type TimelineSegmentKey =
  | 'header'
  | 'media'
  | `block-${number}`;

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TopicLecturePanel: React.FC<TextualLecturePanelProps> = ({
  roomData,
  activeLecture,
  activeTopic,
  onSelectTopic,
  onRefreshRoom,
  onLectureStatusChange,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const lastScrolledKeyRef = useRef<string | null>(null);
  const completionTriggeredRef = useRef<boolean>(false);

  const [currentSecond, setCurrentSecond] = useState<number>(0);
  const [actualAudioDurationSec, setActualAudioDurationSec] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMarkingComplete, setIsMarkingComplete] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const parsedContent: TopicContentJson | null = useMemo(() => {
    if (!activeTopic?.content) return null;
    if (typeof activeTopic.content === 'string') {
      try {
        return JSON.parse(activeTopic.content) as TopicContentJson;
      } catch {
        return null;
      }
    }
    return activeTopic.content as TopicContentJson;
  }, [activeTopic]);

  const fallbackDurationSec = useMemo(() => {
    if (parsedContent?.totalDurationSeconds && parsedContent.totalDurationSeconds > 0) {
      return parsedContent.totalDurationSeconds;
    }
    const mins = Number(String(activeTopic?.duration ?? '5').match(/\d+/)?.[0] ?? 5);
    return Math.max(30, mins * 60);
  }, [parsedContent, activeTopic?.duration]);

  const displayDurationSec = useMemo(() => {
    if (
      activeTopic?.audioUrl &&
      actualAudioDurationSec !== null &&
      Number.isFinite(actualAudioDurationSec) &&
      actualAudioDurationSec > 0
    ) {
      return actualAudioDurationSec;
    }
    return fallbackDurationSec;
  }, [activeTopic?.audioUrl, actualAudioDurationSec, fallbackDurationSec]);

  const programId = roomData?.id ?? activeLecture?.programId ?? '';
  const lectureId = activeTopic?.lectureId ?? activeLecture?.id ?? '';

  const markTopicCompleted = useCallback(async () => {
    if (!activeTopic || !programId || !lectureId) return;
    if (completionTriggeredRef.current) return;
    completionTriggeredRef.current = true;
    setIsMarkingComplete(true);
    setStatusMessage(null);

    try {
      const updated = await topicsApi.update(programId, lectureId, activeTopic.id, {
        status: 'completed',
        isCompleted: true,
      });
      if (updated.data) {
        onSelectTopic(updated.data as unknown as TopicRecord);
      }
      setStatusMessage('Topic marked as completed.');
      await onRefreshRoom();
    } catch (err) {
      completionTriggeredRef.current = false;
      setStatusMessage(
        err instanceof Error ? err.message : 'Unable to mark topic as completed.'
      );
    } finally {
      setIsMarkingComplete(false);
    }
  }, [activeTopic, programId, lectureId, onSelectTopic, onRefreshRoom]);

  // Reset per-topic playback & completion guard when topic changes
  useEffect(() => {
    setCurrentSecond(0);
    setActualAudioDurationSec(null);
    setIsPlaying(false);
    setStatusMessage(null);
    lastScrolledKeyRef.current = null;
    completionTriggeredRef.current = false;
    onLectureStatusChange?.(false);

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [activeTopic?.id, onLectureStatusChange]);

  // Fallback timer when no audioUrl is present or audio element isn't loaded
  useEffect(() => {
    if (!isPlaying || !activeTopic) return;
    if (activeTopic.audioUrl && audioRef.current) return;

    const timer = setInterval(() => {
      setCurrentSecond((prev) => {
        const next = prev + 1;
        if (next >= displayDurationSec) {
          setIsPlaying(false);
          onLectureStatusChange?.(false);
          markTopicCompleted();
          return displayDurationSec;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, activeTopic, displayDurationSec, markTopicCompleted, onLectureStatusChange]);

  const togglePlayPause = async () => {
    if (!activeTopic) return;
    if (activeTopic.audioUrl && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        onLectureStatusChange?.(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
          onLectureStatusChange?.(true);
        } catch {
          setIsPlaying(false);
          onLectureStatusChange?.(false);
        }
      }
    } else {
      const nextState = !isPlaying;
      setIsPlaying(nextState);
      onLectureStatusChange?.(nextState);
    }
  };

  const handleAudioLoadedMetadata = () => {
    if (!audioRef.current) return;
    const dur = audioRef.current.duration;
    if (Number.isFinite(dur) && dur > 0) {
      setActualAudioDurationSec(dur);
    }
  };

  const handleAudioTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentSecond(audioRef.current.currentTime);
    if (
      actualAudioDurationSec === null &&
      Number.isFinite(audioRef.current.duration) &&
      audioRef.current.duration > 0
    ) {
      setActualAudioDurationSec(audioRef.current.duration);
    }
  };

  const handleAudioEnded = () => {
    const finalDuration =
      audioRef.current &&
      Number.isFinite(audioRef.current.duration) &&
      audioRef.current.duration > 0
        ? audioRef.current.duration
        : displayDurationSec;

    setActualAudioDurationSec(finalDuration);
    setIsPlaying(false);
    onLectureStatusChange?.(false);
    setCurrentSecond(finalDuration);
    markTopicCompleted();
  };

  // All sections are visible at once; highlight the section corresponding to playback progress
  const { orderedKeys, activeKey } = useMemo(() => {
    const keys: TimelineSegmentKey[] = ['header'];
    const hasMedia = Boolean(activeTopic?.imageUrl || activeTopic?.videoUrl);
    if (hasMedia) {
      keys.push('media');
    }

    const blocks = parsedContent?.blocks ?? [];
    blocks.forEach((_, idx) => {
      keys.push(`block-${idx}`);
    });

    if (keys.length === 1) {
      return { orderedKeys: keys, activeKey: 'header' as TimelineSegmentKey };
    }

    const effectiveDuration = Math.max(1, displayDurationSec);
    const progressRatio = Math.min(0.9999, Math.max(0, currentSecond / effectiveDuration));
    const activeIndex = Math.min(
      keys.length - 1,
      Math.floor(progressRatio * keys.length)
    );

    return {
      orderedKeys: keys,
      activeKey: keys[activeIndex] ?? 'header',
    };
  }, [parsedContent, currentSecond, displayDurationSec, activeTopic?.imageUrl, activeTopic?.videoUrl]);

  // Smoothly scroll to follow along while playing as the active section advances
  useEffect(() => {
    if (!isPlaying || !activeKey || lastScrolledKeyRef.current === activeKey) return;
    const targetEl = sectionRefs.current[activeKey];
    if (targetEl) {
      lastScrolledKeyRef.current = activeKey;
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [isPlaying, activeKey, orderedKeys]);

  const setSectionRef = (key: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[key] = el;
  };

  if (!activeTopic) {
    return (
      <div
        className={`max-md:h-[calc(98vh-4rem)] max-lg:h-[calc(95vh-4rem)] lg:h-[calc(93vh-4rem)] overflow-y-auto p-6 m-2 md:m-6 rounded-xl border flex items-center justify-center ${
          isDark
            ? 'bg-zinc-950 border-zinc-700 text-zinc-400'
            : 'bg-zinc-50 border-zinc-300 text-zinc-600'
        }`}
      >
        <div className="text-center space-y-2 max-w-md">
          <SparklesIcon className="w-8 h-8 text-emerald-400 mx-auto" />
          <p className="text-sm font-bold">No Topic Selected</p>
          <p className="text-xs text-zinc-500">
            Select a topic from the sidebar to listen and follow along with the lecture.
          </p>
        </div>
      </div>
    );
  }

  const hasMediaSection = Boolean(activeTopic.imageUrl || activeTopic.videoUrl);

  return (
    <div
      className={`max-md:h-[calc(98vh-4rem)] max-lg:h-[calc(95vh-4rem)] lg:h-[calc(93vh-4rem)] overflow-y-auto 
      p-2 md:p-6 m-2 md:m-6 rounded-xl border space-y-6 ${
        isDark
          ? 'bg-zinc-950 border-zinc-700 text-zinc-200'
          : 'bg-zinc-50 border-zinc-300 text-zinc-800'
      }`}
    >
      {/* Sticky Lecture Audio & Follow-Along Control Bar */}
      <div
        className={`stick top-0 z-20 p-3.5 sm:p-4 rounded-2xl border backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg ${
          isDark
            ? 'bg-zinc-900/95 border-zinc-700'
            : 'bg-white/95 border-zinc-300'
        }`}
      >
        {activeTopic.audioUrl && (
          <audio
            ref={audioRef}
            src={activeTopic.audioUrl}
            preload="metadata"
            onLoadedMetadata={handleAudioLoadedMetadata}
            onDurationChange={handleAudioLoadedMetadata}
            onTimeUpdate={handleAudioTimeUpdate}
            onEnded={handleAudioEnded}
            onPlay={() => {
              setIsPlaying(true);
              onLectureStatusChange?.(true);
            }}
            onPause={() => {
              setIsPlaying(false);
              onLectureStatusChange?.(false);
            }}
          />
        )}

        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={togglePlayPause}
            className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 flex items-center justify-center shrink-0 transition-all shadow-md"
            aria-label={isPlaying ? 'Pause lecture audio' : 'Play lecture audio'}
          >
            {isPlaying ? (
              <PauseIcon className="w-5 h-5" />
            ) : (
              <PlayIcon className="w-5 h-5" />
            )}
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase font-extrabold text-emerald-400">
              <SpeakerWaveIcon className="w-3.5 h-3.5 shrink-0" />
              <span>
                {activeTopic.audioUrl ? 'Narrated Audio Stream' : 'Lecture Stream'}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold truncate">
              {activeTopic.title}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <span className="text-xs font-mono font-bold text-zinc-400">
            {formatClock(currentSecond)} / {formatClock(displayDurationSec)}
          </span>

          <button
            type="button"
            disabled={
              isMarkingComplete ||
              activeTopic.isCompleted ||
              activeTopic.status === 'completed'
            }
            onClick={markTopicCompleted}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition-all ${
              activeTopic.isCompleted || activeTopic.status === 'completed'
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400 cursor-default'
                : 'border-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300'
            }`}
          >
            {isMarkingComplete ? (
              <ArrowPathIcon className="w-4 h-4 animate-spin" />
            ) : (
              <CheckCircleIcon className="w-4 h-4" />
            )}
            <span>
              {activeTopic.isCompleted || activeTopic.status === 'completed'
                ? 'Completed'
                : 'Mark Completed'}
            </span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs font-semibold text-emerald-300">
          {statusMessage}
        </div>
      )}

      {/* Full Content Visible — User Can Read/Scroll Freely or Follow Along */}
      {parsedContent ? (
        <div className="space-y-6 pb-16">
          <TopicHeaderSection
            headerTiming={parsedContent.headerTiming}
            isDark={isDark}
            isActive={activeKey === 'header'}
            sectionRef={setSectionRef('header')}
          />

          {hasMediaSection && (
            <TopicMediaSection
              imageUrl={activeTopic.imageUrl}
              videoUrl={activeTopic.videoUrl}
              imageTiming={parsedContent.imageTiming}
              isDark={isDark}
              isActive={activeKey === 'media'}
              sectionRef={setSectionRef('media')}
            />
          )}

          {parsedContent.blocks.map((block, idx) => {
            const key: TimelineSegmentKey = `block-${idx}`;
            const isActive = activeKey === key;

            switch (block.display) {
              case 'TEXT':
                return (
                  <TextBlockView
                    key={key}
                    block={block}
                    isDark={isDark}
                    isActive={isActive}
                    sectionRef={setSectionRef(key)}
                  />
                );
              case 'DOCUMENT':
                return (
                  <DocumentBlockView
                    key={key}
                    block={block}
                    isDark={isDark}
                    isActive={isActive}
                    sectionRef={setSectionRef(key)}
                  />
                );
              case 'MARKDOWN':
                return (
                  <MarkdownBlockView
                    key={key}
                    block={block}
                    isDark={isDark}
                    isActive={isActive}
                    sectionRef={setSectionRef(key)}
                  />
                );
              case 'CODE':
                return (
                  <CodeBlockView
                    key={key}
                    block={block}
                    isDark={isDark}
                    isActive={isActive}
                    sectionRef={setSectionRef(key)}
                  />
                );
              case 'TABLE':
                return (
                  <TableBlockView
                    key={key}
                    block={block}
                    isDark={isDark}
                    isActive={isActive}
                    sectionRef={setSectionRef(key)}
                  />
                );
              default:
                return null;
            }
          })}
        </div>
      ) : (
        <div
          className={`p-6 rounded-2xl border space-y-2 ${
            isDark
              ? 'bg-zinc-900/60 border-zinc-700'
              : 'bg-white border-zinc-300 shadow-sm'
          }`}
        >
          <h3 className="text-base font-bold">{activeTopic.title}</h3>
          <p className="text-xs sm:text-sm leading-relaxed">
            {activeTopic.description}
          </p>
        </div>
      )}
    </div>
  );
};
