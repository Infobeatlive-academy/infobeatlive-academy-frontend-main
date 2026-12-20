'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  GraduationCap,
  Layers,
  Microscope,
  Compass,
  Search,
  CheckCircle2,
  Clock,
  Award,
  HelpCircle,
  Sun,
  Moon,
  ArrowRight,
  ShieldCheck,
  Mail,
} from 'lucide-react';
import {
  PROGRAM_GUIDES,
  PLATFORM_OVERVIEW,
  type DocProgramKey,
  type ProgramGuide,
} from './docs-data';
import { useTheme } from '../../../context/ThemeContext';

const FILTER_TABS: Array<{ key: DocProgramKey; label: string }> = [
  { key: 'all', label: 'All Types' },
  { key: 'PROGRAM', label: 'Program' },
  { key: 'COURSES', label: 'Courses' },
  { key: 'LIBRARY', label: 'Library' },
  { key: 'RESEARCH', label: 'Research' },
  { key: 'CONSULTATION', label: 'Consultation' },
];

function ProgramIcon({ type }: { type: ProgramGuide['key'] }) {
  switch (type) {
    case 'PROGRAM':
      return <GraduationCap className="h-5 w-5 text-emerald-500" />;
    case 'COURSES':
      return <Layers className="h-5 w-5 text-emerald-500" />;
    case 'LIBRARY':
      return <BookOpen className="h-5 w-5 text-emerald-500" />;
    case 'RESEARCH':
      return <Microscope className="h-5 w-5 text-emerald-500" />;
    case 'CONSULTATION':
      return <Compass className="h-5 w-5 text-emerald-500" />;
  }
}

export default function AcademyDocsPageHome() {

 // const { theme } = useTheme();
  const isDark = 'dark';

  const [selectedType, setSelectedType] = useState<DocProgramKey>('all');
  const [query, setQuery] = useState('');
  

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROGRAM_GUIDES.filter((guide) => {
      const matchesType = selectedType === 'all' || guide.key === selectedType;
      if (!matchesType) return false;
      if (!q) return true;

      const haystack = [
        guide.title,
        guide.tagline,
        guide.summary,
        ...guide.levels,
        ...guide.steps.map((s) => `${s.title} ${s.detail}`),
        ...guide.troubleshooting.map((t) => `${t.issue} ${t.fix}`),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedType, query]);

  return (
    <div className={ isDark ? 'min-h-screen bg-zinc-950 text-zinc-100' : 'min-h-screen bg-zinc-50 text-zinc-900' } >
      {/* Top Bar */}
      {/* <header className={`sticky top-0 z-30 border-b backdrop-blur ${
        isDark ? 'border-zinc-800 bg-zinc-950/90' : 'border-zinc-200 bg-white/90'  }`} >

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500 font-bold">
              IB
            </span>
            <div>
              <p className="text-sm font-bold tracking-tight">
                {PLATFORM_OVERVIEW.name} Docs
              </p>
              <p
                className={`text-xs ${
                  isDark ? 'text-zinc-400' : 'text-zinc-600'
                }`}
              >
                End-to-end program guides, demos &amp; support
              </p>
            </div>
          </div> 

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={PLATFORM_OVERVIEW.links.pricing}
              className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                isDark
                  ? 'border border-zinc-800 text-zinc-200 hover:bg-zinc-900'
                  : 'border border-zinc-300 text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              Pricing
            </Link>
            <Link
              href={PLATFORM_OVERVIEW.links.dashboard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
            >
              Open Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
            //   onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle color theme"
              className={`rounded-lg border p-2 ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px4 py-10 sm:px-6 lg:px-8 space-y-6 -mt-3">
        {/* Hero & Quick Facts */}
        <section
          className={`rounded-2xl border p-6  ${
            isDark
              ? 'border-zinc-800 bg-zinc-900/60'
              : 'border-zinc-200 bg-white'
          }`}
        >
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center rounded-full
             bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              Dedicated User Documentation
            </span>
            <h1 className="text-xl font-extrabold tracking-tight sm:text-2xl">
              Master Every Program Type Without Re-Prompting
            </h1>
            <p
              className={`text-sm leading-relaxed sm:text-base ${
                isDark ? 'text-zinc-300' : 'text-zinc-600'
              }`}
            >
              Each guide below is self-contained—covering exact inputs, levels,
              generation times, audio/visual classroom structure, exams,
              certificates, demo walkthroughs, and support fixes.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div
              className={`rounded-xl border p-4 ${
                isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <p className="text-xs font-semibold text-emerald-500">Platforms</p>
              <p className="mt-1 text-sm font-medium">
                {PLATFORM_OVERVIEW.platforms.join(' • ')}
              </p>
            </div>
            <div
              className={`rounded-xl border p-4 ${
                isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <p className="text-xs font-semibold text-emerald-500">Free Trial</p>
              <p className="mt-1 text-sm font-medium">{PLATFORM_OVERVIEW.freeTrial}</p>
            </div>
            <div
              className={`rounded-xl border p-4 ${
                isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
              }`}
            >
              <p className="text-xs font-semibold text-emerald-500">Sign-In</p>
              <p className="mt-1 text-sm font-medium">
                {PLATFORM_OVERVIEW.authMethods.join('  ')}
              </p>
            </div>
          </div>
        </section>

        {/* Filter & Search Bar */}
        <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter docs by program type">
            {FILTER_TABS.map((tab) => {
              const active = selectedType === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedType(tab.key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-emerald-500 text-zinc-950'
                      : isDark
                      ? 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                      : 'border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full md:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search levels, steps, exams, fixes..."
              className={`w-full rounded-xl border py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 ${
                isDark
                  ? 'border-zinc-800 bg-zinc-900 text-zinc-100 placeholder:text-zinc-500'
                  : 'border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-400'
              }`}
            />
          </label>
        </section>

        {/* Dedicated Program Type Guides */}
        <section className="space-y-6">
          {filteredGuides.length === 0 ? (
            <div
              className={`rounded-2xl border p-8 text-center ${
                isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-white'
              }`}
            >
              <p className="text-sm font-semibold">No matching documentation found.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType('all');
                  setQuery('');
                }}
                className="mt-3 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-zinc-950"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredGuides.map((guide) => (
              <article
                key={guide.key}
                id={guide.key.toLowerCase()}
                className={`rounded-2xl border p-6 sm:p-6 space-y-6 ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900/60'
                    : 'border-zinc-200 bg-white'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-zinc-800/60 pb-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <ProgramIcon type={guide.key} />
                      <h2 className="text-2xl font-bold">{guide.title}</h2>
                      <span className="rounded-md bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                        {guide.badge}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${
                        isDark ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {guide.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                        isDark ? 'border-zinc-700 text-zinc-300' : 'border-zinc-300 text-zinc-700'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 text-emerald-500" />
                      {guide.generationWindow}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                        isDark ? 'border-zinc-700 text-zinc-300' : 'border-zinc-300 text-zinc-700'
                      }`}
                    >
                      <Award className="h-3.5 w-3.5 text-emerald-500" />
                      {guide.structureSpec.certificate}
                    </span>
                  </div>
                </div>

                {/* Levels & Spec Grid */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    className={`rounded-xl border p-4 space-y-2 ${
                      isDark ? 'border-zinc-800 bg-zinc-950/50' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                      Supported Levels &amp; Languages
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {guide.levels.map((lvl) => (
                        <span
                          key={lvl}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                            isDark ? 'bg-zinc-800 text-zinc-200' : 'bg-zinc-200 text-zinc-800'
                          }`}
                        >
                          {lvl}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-zinc-400">{guide.languagesNote}</p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 space-y-1.5 text-xs ${
                      isDark ? 'border-zinc-800 bg-zinc-950/50' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-500">
                      Classroom Structure
                    </p>
                    <p><strong>Structure:</strong> {guide.structureSpec.semesters}</p>
                    <p><strong>Lectures:</strong> {guide.structureSpec.lectureLength}</p>
                    <p><strong>Topics:</strong> {guide.structureSpec.topicsPerLecture}</p>
                    <p><strong>Media:</strong> {guide.structureSpec.mediaIncluded}</p>
                    <p><strong>Assessments:</strong> {guide.structureSpec.exams}</p>
                  </div>
                </div>

                {/* Step-by-Step Guide */}
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-500">
                    Step-by-Step Setup &amp; Learning Flow
                  </h3>
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {guide.steps.map((s) => (
                      <div
                        key={s.step}
                        className={`rounded-xl border p-4 ${
                          isDark ? 'border-zinc-800 bg-zinc-950/40' : 'border-zinc-200 bg-zinc-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-emerald-500">
                            STEP {s.step}
                          </span>
                          <span className="text-[11px] font-medium text-zinc-400">
                            {s.uiCue}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold">{s.title}</p>
                        <p
                          className={`mt-1 text-xs leading-relaxed ${
                            isDark ? 'text-zinc-300' : 'text-zinc-600'
                          }`}
                        >
                          {s.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Required Fields Table */}
                <div className="overflow-x-auto rounded-xl border border-zinc-800/70">
                  <table className="w-full text-left text-xs">
                    <thead
                      className={
                        isDark ? 'bg-zinc-950 text-zinc-400' : 'bg-zinc-100 text-zinc-600'
                      }
                    >
                      <tr>
                        <th className="px-4 py-2.5 font-semibold">Form Field</th>
                        <th className="px-4 py-2.5 font-semibold">How to Fill</th>
                        <th className="px-4 py-2.5 font-semibold">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/50">
                      {guide.requiredFields.map((row) => (
                        <tr key={row.field}>
                          <td className="px-4 py-2.5 font-semibold">{row.field}</td>
                          <td className="px-4 py-2.5">{row.guidance}</td>
                          <td className="px-4 py-2.5 font-mono text-emerald-400">
                            {row.example}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Demo Walkthrough & Troubleshooting */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div
                    className={`rounded-xl border p-4 space-y-2 ${
                      isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      {guide.demoWalkthrough.scenarioTitle}
                    </p>
                    <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 text-[11px] text-zinc-200">
                      {JSON.stringify(guide.demoWalkthrough.samplePayload, null, 2)}
                    </pre>
                    <p className="text-xs text-zinc-400">
                      <strong>Expected outcome:</strong> {guide.demoWalkthrough.expectedOutcome}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl border p-4 space-y-2.5 ${
                      isDark ? 'border-zinc-800 bg-zinc-950/60' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                      <HelpCircle className="h-4 w-4" />
                      Support &amp; Troubleshooting
                    </p>
                    <ul className="space-y-2 text-xs">
                      {guide.troubleshooting.map((item) => (
                        <li key={item.issue} className="space-y-0.5">
                          <p className="font-semibold">{item.issue}</p>
                          <p className="text-zinc-400">{item.fix}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Account, Support & Legal Footer */}
        {/* <footer
          className={`rounded-2xl border p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${
            isDark ? 'border-zinc-800 bg-zinc-900/60' : 'border-zinc-200 bg-white'
          }`}
        >
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-sm font-bold">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Account Management, Policies &amp; Support
            </p>
            <p className="text-xs text-zinc-400">
              {PLATFORM_OVERVIEW.accountActions.join(' • ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link href={PLATFORM_OVERVIEW.links.privacy} className="hover:text-emerald-400">
              Privacy Policy
            </Link>
            <Link href={PLATFORM_OVERVIEW.links.terms} className="hover:text-emerald-400">
              Terms &amp; Conditions
            </Link>
            <Link
              href={PLATFORM_OVERVIEW.links.contact}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-emerald-400 hover:bg-emerald-500/25"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact / Feedback
            </Link>
          </div>
        </footer> */}
      </main>
    </div>
  );
}