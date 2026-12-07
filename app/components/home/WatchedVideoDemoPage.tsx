'use client';

import React, { useMemo, useState } from 'react';
import {
  PlaySquare,
  Search,
  X,
  BookOpen,
  GraduationCap,
  Microscope,
  Library,
  MessageSquareHeart,
  Settings,
  Film,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';

export interface DemoVideo {
  id: string;
  title: string;
  category:
    | 'Program'
    | 'Course'
    | 'Research'
    | 'Library'
    | 'Consultation'
    | 'Account Setting';
  duration: string;
  youtubeId: string;
  description: string;
  highlights: string[];
  icon: React.ElementType;
}

/**
 * Scalable registry of InfoBeatLive Academy walkthrough videos.
 * Replace placeholder `youtubeId` values with your live YouTube video IDs.
 */
export const DEMO_VIDEOS: DemoVideo[] = [
  {
    id: 'program-demo',
    title: 'Program Demo',
    category: 'Program',
    duration: '06:45',
    youtubeId: 'SXT5wp6P060',
    description:
      'Explore how InfoBeatLive structures full academic tracks across Faculty, Department, Program, Level, and Semester hierarchies with automated daily timetables.',
    highlights: ['Curriculum Hierarchy', 'Automated Timetables', 'Mastery Progression'],
    icon: GraduationCap,
  },
  {
    id: 'course-demo',
    title: 'Course Demo',
    category: 'Course',
    duration: '08:20',
    youtubeId: 'SXT5wp6P060',
    description:
      'See how timed 20–120 minute classroom lectures, Voice Faculty instruction, interactive notes, and continuous assessments work together inside a course.',
    highlights: ['Timed Lectures', 'Voice + Text Faculty', 'Continuous Exams'],
    icon: BookOpen,
  },
  {
    id: 'research-demo',
    title: 'Research Demo',
    category: 'Research',
    duration: '07:10',
    youtubeId: 'SXT5wp6P060',
    description:
      'Walk through structured literature synthesis, technical investigation workflows, and scholarly research outputs built for serious degree and senior tracks.',
    highlights: ['Topic Synthesis', 'Structured Inquiry', 'Academic Rigor'],
    icon: Microscope,
  },
  {
    id: 'library-demo',
    title: 'Library Demo',
    category: 'Library',
    duration: '05:50',
    youtubeId: 'SXT5wp6P060',
    description:
      'Navigate reference modules, study guides, visual diagrams, and foundational syllabus archives organized for fast, distraction-free academic lookup.',
    highlights: ['Study Guides', 'Visual Diagrams', 'Syllabus Archive'],
    icon: Library,
  },
  {
    id: 'consultation-demo',
    title: 'Consultation Demo',
    category: 'Consultation',
    duration: '05:15',
    youtubeId: 'SXT5wp6P060',
    description:
      'Learn how scholars and institutional coordinators use guided academic consultations, placement reviews, and remediation guidance to stay on track.',
    highlights: ['Placement Guidance', 'Remediation Paths', 'Coordinator Support'],
    icon: MessageSquareHeart,
  },
  {
    id: 'account-setting-demo',
    title: 'Account Setting Demo',
    category: 'Account Setting',
    duration: '04:40',
    youtubeId: 'SXT5wp6P060',
    description:
      'Configure your profile, curriculum region, light/dark theme preferences, notification controls, and verified transcript/account security settings.',
    highlights: ['Profile & Region', 'Theme & Alerts', 'Security & Credentials'],
    icon: Settings,
  },
];

const CATEGORIES: Array<'All' | DemoVideo['category']> = [
  'All',
  'Program',
  'Course',
  'Research',
  'Library',
  'Consultation',
  'Account Setting',
];

export default function WatchedVideoDemoPageHome() {
  const { theme } = useTheme();
  const isDark =  'dark'; //theme ===

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | DemoVideo['category']>('All');

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return DEMO_VIDEOS.filter((video) => {
      const matchesCategory =
        selectedCategory === 'All' || video.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        video.title.toLowerCase().includes(q) ||
        video.category.toLowerCase().includes(q) ||
        video.description.toLowerCase().includes(q) ||
        video.highlights.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div
      className={`min-h-screen  p-4 transition-colors duration-200 ${
        isDark ? 'text-white' : 'text-zinc-900'
      }`}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-8 sm:mb-10">
        <div
          className={`inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full border mb-4 ${
            isDark
              ? 'text-emerald-400 border-emerald-700/80 bg-emerald-950/30'
              : 'text-emerald-700 border-emerald-300 bg-emerald-50/80'
          }`}
        >
          <PlaySquare className="w-3.5 h-3.5 shrink-0" />
          <span>InfoBeatLive Academy Walkthroughs</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Watched Video Demos
        </h1>

        <p
          className={`mt-3 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          Watch guided walkthroughs across Programs, Courses, Research, Library,
          Consultation, and Account Settings—searchable in real time on any device.
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="max-w-7xl mx-auto mb-8 space-y-3.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search
              className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search demos by title, or topic (e.g., Course, Library)..."
              aria-label="Search video demos"
              className={`w-full pl-10 pr-9 py-2.5 text-xs sm:text-sm rounded-xl border outline-none transition-colors ${
                isDark
                  ? 'bg-zinc-900/80 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-emerald-500'
                  : 'bg-white border-zinc-300 text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-600 shadow-2xs'
              }`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className={`p-1 rounded-lg absolute right-2.5 top-1/2 -translate-y-1/2 transition-colors ${
                  isDark
                    ? 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                }`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Result Count Pill */}
          <div
            className={`inline-flex items-center justify-between sm:justify-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium ${
              isDark
                ? 'bg-zinc-900/60 border-zinc-700 text-zinc-300'
                : 'bg-zinc-50 border-zinc-300 text-zinc-700'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-emerald-500" />
              Showing <strong>{filteredVideos.length}</strong> of{' '}
              <strong>{DEMO_VIDEOS.length}</strong> demos
            </span>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                type="button"
                onClick={clearFilters}
                className={`text-[11px] font-semibold underline underline-offset-2 ${
                  isDark ? 'text-emerald-400' : 'text-emerald-600'
                }`}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Mobile-Friendly Horizontal Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? isDark
                      ? 'bg-emerald-600 border-emerald-500 text-white'
                      : 'bg-emerald-600 border-emerald-600 text-white'
                    : isDark
                    ? 'bg-zinc-900/60 border-zinc-700 text-zinc-300 hover:bg-zinc-800'
                    : 'bg-white border-zinc-300 text-zinc-700 hover:bg-zinc-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Videos Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredVideos.length === 0 ? (
          <div
            className={`p-10 sm:p-14 rounded-2xl border text-center max-w-lg mx-auto ${
              isDark
                ? 'bg-zinc-900/50 border-zinc-700'
                : 'bg-white border-zinc-300 shadow-xs'
            }`}
          >
            <Search
              className={`w-8 h-8 mx-auto mb-3 ${
                isDark ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            />
            <h2 className="text-sm sm:text-base font-bold">
              No matching video demos found
            </h2>
            <p
              className={`text-xs mt-1.5 leading-relaxed ${
                isDark ? 'text-zinc-400' : 'text-zinc-600'
              }`}
            >
              Try searching for another keyword such as Program, Course, Research,
              Library, Consultation, or Account Setting.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-xl 
              text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
            >
              Show All 6 Demos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {filteredVideos.map((video) => {
              const Icon = video.icon;
              return (
                <article
                  key={video.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all ${
                    isDark
                      ? 'bg-zinc-900/55 border-zinc-800 hover:border-zinc-700'
                      : 'bg-white border-zinc-200 hover:border-zinc-300 shadow-xs'
                  }`}
                >
                  <div>
                    {/* Responsive YouTube Iframe Container */}
                    <div
                      className={`relative w-full aspect-video border-b ${
                        isDark
                          ? 'bg-zinc-950 border-zinc-800'
                          : 'bg-zinc-100 border-zinc-200'
                      }`}
                    >
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                        title={`${video.title} - InfoBeatLive Academy`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        loading="lazy"
                        className="w-full h-full border-0"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                            isDark
                              ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800/70'
                              : 'bg-emerald-100 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{video.category}</span>
                        </span>

                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                            isDark ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          {video.duration}
                        </span>
                      </div>

                      <h2 className="text-base sm:text-lg font-bold tracking-tight">
                        {video.title}
                      </h2>

                      <p
                        className={`mt-2 text-xs sm:text-[13px] line-clamp-3 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {video.description}
                      </p>
                    </div>
                  </div>

                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}







                  {/* Feature Tags Footer */}
                  // <div
                  //   className={`px-4 sm:px-5 py-3 border-t flex flex-wrap items-center gap-1.5 ${
                  //     isDark
                  //       ? 'bg-zinc-950/50 border-zinc-800/90'
                  //       : 'bg-zinc-50/80 border-zinc-200/80'
                  //   }`}
                  // >
                  //   <Sparkles className="w-3.5 h-3.5 text-emerald-500 mr-0.5 shrink-0" />
                  //   {video.highlights.map((tag) => (
                  //     <span
                  //       key={tag}
                  //       className={`text-[10px] sm:text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                  //         isDark
                  //           ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                  //           : 'bg-white border-zinc-200 text-zinc-700'
                  //       }`}
                  //     >
                  //       {tag}
                  //     </span>
                  //   ))}
                  // </div>