'use client';
import React, { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { StagedQuestion } from './types';
import { XMarkIcon, PaperAirplaneIcon, LockClosedIcon, CheckCircleIcon, QuestionMarkCircleIcon } from '@heroicons/react/24/outline';

interface InLectureQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLectureOngoing: boolean;
  stagedQuestion: StagedQuestion | null;
  onSaveQuestion: (question: StagedQuestion) => void;
}

export const InLectureQuestionModal: React.FC<InLectureQuestionModalProps> = ({
  isOpen,
  onClose,
  isLectureOngoing,
  stagedQuestion,
  onSaveQuestion
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [text, setText] = useState<string>(stagedQuestion?.text || '');

  if (!isOpen) return null;

  const handleStageOrSubmit = () => {
    if (!text.trim()) return;
    onSaveQuestion({
      text,
      submittedAt: new Date().toLocaleTimeString()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <div className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden ${
        isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'
      }`}>
        
        {/* Modal Title */}
        <div className={`px-4 border-b flex items-center justify-between ${
          isDark ? 'border-zinc-700 bg-zinc-900/50' : 'border-zinc-300 bg-zinc-50'
        }`}>
          <div className="flex items-center gap-2">
            <QuestionMarkCircleIcon className="w-6 h-6 text-emerald-500" />
            <h3 className="text-xs uppercase font-bold">InfoBeatLive Faculty Of Questions</h3>
          </div>
          <button onClick={onClose} className="p-1 m-1  rounded-xl border border-zinc-700 hover:bg-zinc-800">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          
          {/* Real Classroom Protocol Lock Notice */}
          <div className={`p-4 rounded-2xl border text-xs space-y-1 text-white ${
            isLectureOngoing ? ' bg-amber-500 border-zinc-600 '
              : ' bg-emerald-500 border-zinc-600 '
          }`}>
            <div className="flex items-center gap-2 font-bold">
              {isLectureOngoing ? <LockClosedIcon className="w-4 h-4" /> 
              : <CheckCircleIcon className="w-4 h-4" />}
              <span>{isLectureOngoing ? 'Lecture in Progress • Queue Mode' 
              : 'Lecture Completed • Ready for Submission'}</span>
            </div>
            <p className="text-[12px] font-bold opacity-80">
              {isLectureOngoing
                ? 'You can draft, record, and stage your question now. It will be dispatched automatically once the lecturer concludes the live stream.'
                : `The lecture is complete! You can now send your question directly to flex school faculty of questions
                   and you will get the answers instantly.`}
            </p>
          </div>

          {/* Textarea Input */}
          <textarea
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your question regarding this lecture and topics..."
            className={`w-full p-2 rounded-2xl border text-xs focus:outline-none focus:border-emerald-500 ${
            isDark ? 'bg-zinc-900 border-zinc-700 text-zinc-200' : 'bg-zinc-50 border-zinc-300 text-zinc-800'
            }`}
          />

          {/* Audio Recording & Attachment Tools */}
          <div className="flex items-center justify-between">
            <button
              onClick={handleStageOrSubmit}
              className={`w-full flex justify-center px-5 py-3.5 rounded-xl font-bold text-sm items-center gap-2 shadow-lg ${
                isLectureOngoing
                  ? 'bg-amber-500 hover:bg-amber-400 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-zinc-50'
              }`}
            >
              <PaperAirplaneIcon className="w-5 h-5" />
              <span>{isLectureOngoing ? 'Stage Question' : 'Send Question Now'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};