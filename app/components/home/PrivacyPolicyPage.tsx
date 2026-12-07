'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Eye,
  Database,
  Cpu,
  GraduationCap,
  FileCheck2,
  UserCheck,
  Globe,
  Mail,
  ChevronRight,
  Clock,
  Scale,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface PolicySection {
  id: string;
  number: string;
  title: string;
  icon: React.ElementType;
  summary: string;
  points: {
    heading: string;
    detail: string;
  }[];
}

const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'information-collected',
    number: '01',
    title: 'Information We Collect',
    icon: Database,
    summary:
      'We collect only the academic, identity, and telemetry records required to run structured curricula, timed lectures, and verified certification.',
    points: [
      {
        heading: 'Account & Matriculation Data',
        detail:
          'Full name, email address, country/regional curriculum selection, academic track (Advanced K–12, University & Degree, or Senior Professional), and billing status.',
      },
      {
        heading: 'Academic & Assessment Records',
        detail:
          'Enrollment hierarchy (Faculty, Department, Program, Level, Semester, Course, Module), continuous assessment submissions, timed exam responses, lab exercises, and mastery scores.',
      },
      {
        heading: 'Classroom & Proctoring Telemetry',
        detail:
          'Attendance timestamps for enforced 20–120 minute lecture sessions, pacing logs, integrity verification signals during proctored examinations, and voice/text faculty interaction logs.',
      },
      {
        heading: 'Technical & Device Metadata',
        detail:
          'Browser type, operating system, IP-derived region for curriculum alignment, session tokens, and audio playback preferences for Voice Faculty lectures.',
      },
    ],
  },
  {
    id: 'how-we-use-data',
    number: '02',
    title: 'How We Use Institutional Data',
    icon: Cpu,
    summary:
      'Your data powers automated timetable synthesis, mastery-gated progression, and tamper-proof credential issuance.',
    points: [
      {
        heading: 'Curriculum & Timetable Synthesis',
        detail:
          'Generating personalized daily study schedules, multi-subject workloads, and prerequisite dependency trees aligned with national or professional standards.',
      },
      {
        heading: 'AI Faculty Instruction & Grading',
        detail:
          'Evaluating open-ended assignments, practical code/system defenses, and timed examinations against strict institutional grading rubrics.',
      },
      {
        heading: 'Automated Progression Enforcement',
        detail:
          'Verifying 100% concept mastery thresholds before unlocking subsequent modules, semesters, or final graduation eligibility.',
      },
      {
        heading: 'Cryptographic Credentialing',
        detail:
          'Issuing digitally signed transcripts, semester reports, and verifiable InfoBeatLive Academy certificates.',
      },
    ],
  },
  {
    id: 'ai-faculty-processing',
    number: '03',
    title: 'AI Faculty & Automated Evaluation',
    icon: Eye,
    summary:
      'Our AI engines operate strictly as structured faculty instructors, proctors, and examiners—never as public data harvesters.',
    points: [
      {
        heading: 'No Public Model Training on Student Work',
        detail:
          'Your examination answers, code submissions, voice Q&A transcripts, and research work remain your intellectual property and are never sold or used to train third-party public foundation models.',
      },
      {
        heading: 'Deterministic Rubric Auditing',
        detail:
          'Automated grading decisions are logged with rubric breakdowns so scholars can review evaluation criteria and request academic grade audits.',
      },
      {
        heading: 'Voice Synthesis & Audio Logs',
        detail:
          'Interactive voice lecture queries are processed transiently to deliver spoken faculty explanations and study notes.',
      },
    ],
  },
  {
    id: 'k12-student-privacy',
    number: '04',
    title: 'Advanced K–12 & Minor Protections',
    icon: GraduationCap,
    summary:
      'Enhanced privacy safeguards apply to primary and secondary scholars enrolled in K–12 STEM, language, and mathematics tracks.',
    points: [
      {
        heading: 'Parental & Institutional Oversight',
        detail:
          'Accounts for learners under the legal age of digital consent require verifiable parent, legal guardian, or accredited school administrator authorization.',
      },
      {
        heading: 'Strict Data Minimization',
        detail:
          'K–12 accounts never display behavioral advertising, public social profiles, or third-party tracking pixels. Progress transcripts are shared exclusively with authorized parents or partner schools.',
      },
    ],
  },
  {
    id: 'transcript-verification',
    number: '05',
    title: 'Transcripts & Third-Party Sharing',
    icon: FileCheck2,
    summary:
      'We do not sell, rent, or trade personal or academic records to marketers or data brokers.',
    points: [
      {
        heading: 'Employer & University Verification',
        detail:
          'When you share a cryptographically signed transcript or certificate ID, verifying institutions can confirm credential authenticity, program title, and completion date via our verification registry.',
      },
      {
        heading: 'Vetted Infrastructure Sub-Processors',
        detail:
          'We partner strictly with enterprise cloud hosting, payment processors, and voice synthesis providers bound by strict Data Processing Agreements (DPAs) and encryption standards.',
      },
      {
        heading: 'Legal & Regulatory Compliance',
        detail:
          'Information may be disclosed only when required by applicable law, valid judicial order, or to protect examination integrity against fraud.',
      },
    ],
  },
  {
    id: 'security-retention',
    number: '06',
    title: 'Security & Record Retention',
    icon: Lock,
    summary:
      'Institutional records are protected with defense-in-depth encryption and retained according to academic archiving standards.',
    points: [
      {
        heading: 'End-to-End Encryption',
        detail:
          'All data in transit is secured via TLS 1.3, and stored academic records, exam logs, and user credentials are encrypted at rest using AES-256.',
      },
      {
        heading: 'Academic Archive Retention',
        detail:
          'Active study telemetry is retained while your account remains active. Issued transcripts and cryptographic verification hashes are preserved to ensure lifelong credential validity unless you request formal revocation.',
      },
    ],
  },
  {
    id: 'your-rights',
    number: '07',
    title: 'Your Privacy & Data Rights',
    icon: UserCheck,
    summary:
      'You maintain full transparency and control over your personal profile and academic records.',
    points: [
      {
        heading: 'Access, Export & Correction',
        detail:
          'You may inspect your profile details, download your complete academic record, or request corrections to inaccurate identity metadata at any time.',
      },
      {
        heading: 'Account Closure & Erasure',
        detail:
          'You may request permanent deletion of your personal account data via your profile settings or by contacting our Data Protection Officer, subject to statutory financial and academic record obligations.',
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  const { theme } = useTheme();
  const isDark =  'dark'; //theme ===
  const [activeSection, setActiveSection] = useState<string>(PRIVACY_SECTIONS[0].id);

  return (
    <div
      className={`min-h-screen bg-zinc-950  transition-colors duration-200 p-2 sm:p-6 ${
        isDark ? 'text-white' : 'text-zinc-900'
      }`}
    >
      {/* Header / Hero mb-8 sm:mb-12. px-4 sm:px-6 lg:px-8 py-8 sm:py-12 */}
      <div className="max-w-8xl mx-auto text-center mb-6">
        <div
          className={`inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full border mb-4 ${
            isDark
              ? 'text-emerald-400 border-emerald-700/80 bg-emerald-950/30'
              : 'text-emerald-700 border-emerald-300 bg-emerald-50/80'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Institutional Data Governance & Privacy</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Privacy Policy
        </h1>

        <p
          className={`mt-3 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          How InfoBeatLive Academy collects, safeguards, and processes academic records,
          AI faculty evaluations, proctoring logs, and cryptographically signed credentials.
        </p>

        {/* Meta Strip */}
        <div
          className={`mt-5 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs px-4 py-2 rounded-xl border ${
            isDark
              ? 'bg-zinc-900/60 border-zinc-800 text-zinc-400'
              : 'bg-zinc-50 border-zinc-200 text-zinc-600'
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-500" />
            Effective: November 30, 2026
          </span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-indigo-500" />
            NDPR, GDPR & Global Student Privacy Aligned
          </span>
        </div>
      </div>

      {/* Key Commitments Banner (Mobile-first 1-col -> 3-col) */}
      <div className="max-w-8xl mx-auto mb-6 grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-4">
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <Lock className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Zero Data Monetization</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              We never sell student profiles, exam telemetry, or study activity to advertisers or brokers.
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <Cpu className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Protected Academic Work</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Your assignments, code, and exam defenses are isolated and never train public AI models.
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <FileCheck2 className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Verifiable Ownership</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              You control who verifies your cryptographically signed transcripts and diplomas.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Horizontal Pill Nav + Desktop Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6">
          <div
            className={`p-3.5 sm:p-5 rounded-2xl border ${
              isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
            }`}
          >
            <p
              className={`text-[11px] font-bold uppercase tracking-wider mb-3 px-1 ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Policy Contents
            </p>

            {/* Horizontal scroll on mobile, vertical stack on desktop */}
            <nav
              aria-label="Privacy Policy Sections"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
            >
              {PRIVACY_SECTIONS.map((section) => {
                const isActive = activeSection === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={() => setActiveSection(section.id)}
                    className={`shrink-0 lg:shrink flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      isActive
                        ? isDark
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/70'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : isDark
                        ? 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 border border-transparent'
                        : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className="font-mono text-[10px] opacity-70">{section.number}</span>
                      <span className="truncate">{section.title}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 hidden lg:block opacity-60 shrink-0" />
                  </a>
                );
              })}
            </nav>

            {/* Cross-link to Terms */}
            <div
              className={`mt-4 pt-4 border-t hidden lg:block ${
                isDark ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <Link
                href="/terms"
                className={`flex items-center justify-between text-xs font-semibold px-3 py-2.5 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-zinc-700 hover:bg-zinc-800 text-zinc-200'
                    : 'border-zinc-300 hover:bg-zinc-50 text-zinc-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-emerald-500" />
                  Read Terms & Conditions
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Policy Sections */}
        <main className="lg:col-span-8 space-y-5 sm:space-y-6">
          {PRIVACY_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 p-5 sm:p-7 rounded-2xl border transition-colors ${
                  isDark
                    ? 'bg-zinc-900/50 border-zinc-800'
                    : 'bg-white border-zinc-200 shadow-xs'
                }`}
              >
                <div className="flex items-start gap-3.5 mb-3">
                  <div
                    className={`p-2.5 rounded-xl border shrink-0 ${
                      isDark
                        ? 'bg-zinc-950 border-zinc-800 text-emerald-400'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span
                      className={`text-[11px] font-mono font-semibold uppercase tracking-wider ${
                        isDark ? 'text-emerald-400' : 'text-emerald-700'
                      }`}
                    >
                      Section {section.number}
                    </span>
                    <h2 className="text-base sm:text-xl font-bold tracking-tight mt-0.5">
                      {section.title}
                    </h2>
                  </div>
                </div>

                <p
                  className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  }`}
                >
                  {section.summary}
                </p>

                <div className="space-y-3">
                  {section.points.map((item) => (
                    <div
                      key={item.heading}
                      className={`p-3.5 sm:p-4 rounded-xl border ${
                        isDark
                          ? 'bg-zinc-950/60 border-zinc-800/90'
                          : 'bg-zinc-50/80 border-zinc-200/80'
                      }`}
                    >
                      <h3 className="text-xs sm:text-sm font-semibold">{item.heading}</h3>
                      <p
                        className={`text-xs sm:text-[13px] mt-1 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          {/* Contact & DPO Footer Card */}
          <div
            className={`p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDark
                ? 'bg-zinc-900/70 border-zinc-700'
                : 'bg-zinc-50 border-zinc-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold">Data Protection & Privacy Inquiries</h3>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  Need a data export, K–12 guardian verification, or privacy audit? Contact our
                  Institutional Privacy Office.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/dashboard/contact"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                Contact Privacy Office
              </Link>
              <Link
                href="/terms"
                className={`lg:hidden inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                  isDark
                    ? 'border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                    : 'border-zinc-300 text-zinc-800 hover:bg-white'
                }`}
              >
                Terms
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}