'use client';
import React from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface CourseOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  sideBar: any | null;
}

export const TopicsOverView: React.FC<CourseOverviewModalProps> = ({
  isOpen, 
  onClose,
  sideBar
  }) => {


  const { theme } = useTheme();
  const isDark = theme === 'dark';
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-lg">
      <div className={`w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col 
      max-h-[92vh] sm:max-h-[88vh] transition-all ${
        isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'}`}>

        <div className={`px-4 pb-1 border-b flex items-start justify-between gap-4 ${
          isDark ? 'border-zinc-700 bg-zinc-900/60' : 'border-zinc-300 bg-zinc-50'}`}>
         
          <button
            onClick={onClose}
            className={`p-1 m-1 mt-2 text-xs px-3 rounded-full border transition-all uppercase font-bold ${
              isDark ? 'border-emerald-700 hover:bg-emerald-800 text-emerald-400 hover:text-white' 
              : 'border-emerald-300 hover:bg-emerald-100 text-emerald-500'}`} >
           InfoBeatLive AI Faculty Of Lectures
          </button>

          <button
            onClick={onClose}
            className={`p-1 m-1 rounded-xl border transition-all ${
              isDark ? 'border-emerald-700 hover:bg-emerald-800 text-emerald-400 hover:text-white' 
              : 'border-emerald-300 hover:bg-emerald-200 text-emerald-600'}`} >
            <XMarkIcon className="w-5 h-5" /> 
          </button>
        </div>

        <div className="p-2 sm:p-4 overflow-y-auto flex-1 space-y-6">
           {/* <Topics /> */}
           {sideBar} 
        </div>

      </div>
    </div>
  );
};

