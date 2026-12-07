'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Scale,
  BookOpen,
  Award,
  ShieldAlert,
  Clock,
  CreditCard,
  Copyright,
  AlertTriangle,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface TermsSection {
  id: string;
  number: string;
  title: string;
  icon: React.ElementType;
  summary: string;
  clauses: {
    heading: string;
    detail: string;
  }[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'institutional-scope',
    number: '01',
    title: 'Institutional Scope & Acceptance',
    icon: BookOpen,
    summary:
      'By matriculating into InfoBeatLive Academy, you agree to abide by our structured academic governance, curriculum rules, and platform policies.',
    clauses: [
      {
        heading: 'Structured Educational Ecosystem',
        detail:
          'InfoBeatLive Academy is an institution-grade learning system organized across Institution → Faculty → Department → Program → Level/Year → Semester → Course → Module hierarchies. It is not an open video marketplace or casual prompt chatbot.',
      },
      {
        heading: 'Eligibility & Matriculation Accuracy',
        detail:
          'Scholars must provide accurate identity and educational track details (Advanced K–12, University & Degree, or Senior Professional). Learners below the age of majority require verified parent, guardian, or institutional sponsorship.',
      },
    ],
  },
  {
    id: 'academic-progression',
    number: '02',
    title: 'Curriculum Discipline & Automated Progression',
    icon: Clock,
    summary:
      'Advancement on InfoBeatLive Academy is strictly governed by demonstrated mastery and enforced study discipline—not passive video completion.',
    clauses: [
      {
        heading: 'No Skipping or Arbitrary Module Jumping',
        detail:
          'Prerequisites are enforced automatically by the platform. Scholars cannot unlock advanced modules, subsequent courses, or higher semesters until prior assessments and mastery thresholds are passed.',
      },
      {
        heading: 'Timed Classroom Lectures (20–120 Minutes)',
        detail:
          'Lectures simulate live academic sessions with enforced study durations, voice or interactive text instruction, guided practice, and continuous assessments.',
      },
      {
        heading: 'Remediation Upon Assessment Failure',
        detail:
          'If a scholar does not meet required mastery thresholds on a continuous assessment or semester examination, the AI Faculty assigns targeted remediation modules before re-examination is permitted.',
      },
    ],
  },
  {
    id: 'academic-integrity',
    number: '03',
    title: 'Academic Integrity & Proctoring Code',
    icon: ShieldAlert,
    summary:
      'Every scholar is bound by a strict Honor Code to preserve the credibility and rigor of InfoBeatLive transcripts and diplomas.',
    clauses: [
      {
        heading: 'Prohibited Misconduct',
        detail:
          'Impersonation, using unauthorized external AI tools or answer-sharing networks during proctored exams, bypassing session timers, or manipulating platform telemetry is strictly prohibited.',
      },
      {
        heading: 'AI Proctor & Examiner Authority',
        detail:
          'Proctored examinations are monitored for behavioral anomalies and response authenticity. Flagged integrity violations may result in immediate exam invalidation, semester suspension, or permanent expulsion.',
      },
    ],
  },
  {
    id: 'credentials-transcripts',
    number: '04',
    title: 'Certificates, Transcripts & Accreditation Notice',
    icon: Award,
    summary:
      'Verified completion awards cryptographically signed InfoBeatLive credentials backed by auditable assessment records.',
    clauses: [
      {
        heading: 'Issuance & Cryptographic Verification',
        detail:
          'Upon passing all required modules, labs, and semester examinations within a program, scholars receive an official InfoBeatLive Academy certificate and itemized academic transcript verifiable via cryptographic signature.',
      },
      {
        heading: 'Institutional Recognition Scope',
        detail:
          'While our curricula align with national university and senior industry standards, degree equivalence or credit transfer remains at the discretion of receiving universities, licensing boards, or employers.',
      },
      {
        heading: 'Credential Revocation',
        detail:
          'InfoBeatLive reserves the right to revoke any transcript or certificate if post-issuance audits uncover examination fraud or identity falsification.',
      },
    ],
  },
  {
    id: 'subscriptions-payments',
    number: '05',
    title: 'Tuition Plans, Billing & Refunds',
    icon: CreditCard,
    summary:
      'Access to full program tracks, AI Voice Faculty sessions, and proctored examination credits is governed by your selected plan.',
    clauses: [
      {
        heading: 'Subscription & Program Tiers',
        detail:
          'Free introductory modules may be offered for placement evaluation. Full semester enrollments, AI Voice Faculty instruction, and proctored certification require an active paid plan billed at the stated cycle.',
      },
      {
        heading: 'Cancellations & Refund Window',
        detail:
          'You may cancel recurring billing at any time before your next renewal date. Refunds for newly purchased plans are eligible within 7 days of initial payment provided no proctored semester examination has been attempted or certificate issued.',
      },
    ],
  },
  {
    id: 'intellectual-property',
    number: '06',
    title: 'Intellectual Property & Platform License',
    icon: Copyright,
    summary:
      'All curricula, AI faculty workflows, visual diagrams, and assessment engines belong exclusively to InfoBeatLive.',
    clauses: [
      {
        heading: 'Proprietary Academic Content',
        detail:
          'Syllabi, structured modules, voice lecture scripts, diagrams, and examination banks are protected by copyright and trade secret laws. Scraping, redistributing, or reselling course materials is prohibited.',
      },
      {
        heading: 'Scholar Work Ownership',
        detail:
          'You retain ownership of original code, essays, and capstone architectures you author during coursework, granting InfoBeatLive a limited license to evaluate, grade, and archive them for academic audit purposes.',
      },
    ],
  },
  {
    id: 'liability-governing-law',
    number: '07',
    title: 'Disclaimers, Liability & Governing Law',
    icon: AlertTriangle,
    summary:
      'Standard legal boundaries governing platform availability, academic outcomes, and dispute resolution.',
    clauses: [
      {
        heading: 'Educational Outcome Disclaimer',
        detail:
          'InfoBeatLive provides rigorous instruction and verified mastery testing, but does not guarantee external employment, university admission, or third-party licensing outcomes.',
      },
      {
        heading: 'Limitation of Liability',
        detail:
          'To the maximum extent permitted by applicable law, InfoBeatLive’s aggregate liability arising out of platform use shall not exceed the tuition fees paid by you during the twelve (12) months preceding the claim.',
      },
      {
        heading: 'Governing Law & Dispute Resolution',
        detail:
          'These Terms are governed by the laws of the Federal Republic of Nigeria, without prejudice to mandatory consumer or student protection laws in your jurisdiction.',
      },
    ],
  },
];

export default function TermsAndConditionsPage() {
  const { theme } = useTheme();
  const isDark  =  'dark'; //
  const [activeSection, setActiveSection] = useState<string>(TERMS_SECTIONS[0].id);

  return (
    <div
      className={`min-h-screen bg-zinc-950 transition-colors duration-200 p-2 sm:p-6 ${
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
          <Scale className="w-3.5 h-3.5 shrink-0" />
          <span>Academic Charter & Terms of Service</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Terms & Conditions
        </h1>

        <p
          className={`mt-3 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          The institutional rules, mastery progression standards, examination honor code, and
          credentialing terms governing enrollment at InfoBeatLive Academy.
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
            Last Updated: November 30, 2026
          </span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span className="inline-flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-emerald-500" />
            Applies to All K–12, University & Professional Tracks
          </span>
        </div>
      </div>

      {/* Core Institutional Pillars Strip */}
      <div className="max-w-8xl mx-auto mb-6  grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-4">
        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Mastery-Gated Advancement</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              No skipping modules. Advancement unlocks strictly after verified assessment mastery.
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <ShieldAlert className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Strict Proctored Rigor</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Timed lectures and proctored exams enforce authentic individual scholarship.
            </p>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex items-start gap-3 ${
            isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200 shadow-xs'
          }`}
        >
          <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xs sm:text-sm font-bold">Signed Credentials</h2>
            <p className={`text-[11px] sm:text-xs mt-1 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Graduates earn cryptographically signed transcripts and verifiable diplomas.
            </p>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Mobile Scrollable Nav + Desktop Sticky TOC */}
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
              Terms Directory
            </p>

            <nav
              aria-label="Terms and Conditions Sections"
              className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
            >
              {TERMS_SECTIONS.map((section) => {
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

            {/* Cross-link to Privacy Policy */}
            <div
              className={`mt-4 pt-4 border-t hidden lg:block ${
                isDark ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <Link
                href="/privacy"
                className={`flex items-center justify-between text-xs font-semibold px-3 py-2.5 rounded-xl border transition-colors ${
                  isDark
                    ? 'border-zinc-700 hover:bg-zinc-800 text-zinc-200'
                    : 'border-zinc-300 hover:bg-zinc-50 text-zinc-800'
                }`}
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Read Privacy Policy
                </span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>

        {/* Terms Clauses */}
        <main className="lg:col-span-8 space-y-5 sm:space-y-6">
          {TERMS_SECTIONS.map((section) => {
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
                      Article {section.number}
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
                  {section.clauses.map((clause) => (
                    <div
                      key={clause.heading}
                      className={`p-3.5 sm:p-4 rounded-xl border ${
                        isDark
                          ? 'bg-zinc-950/60 border-zinc-800/90'
                          : 'bg-zinc-50/80 border-zinc-200/80'
                      }`}
                    >
                      <h3 className="text-xs sm:text-sm font-semibold">{clause.heading}</h3>
                      <p
                        className={`text-xs sm:text-[13px] mt-1 leading-relaxed ${
                          isDark ? 'text-zinc-400' : 'text-zinc-600'
                        }`}
                      >
                        {clause.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}

          {/* Academic Governance Contact Footer */}
          <div
            className={`p-5 sm:p-6 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isDark
                ? 'bg-zinc-900/70 border-zinc-700'
                : 'bg-zinc-50 border-zinc-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <Scale className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold">Academic Governance & Institutional Licensing</h3>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    isDark ? 'text-zinc-400' : 'text-zinc-600'
                  }`}
                >
                  Questions regarding institutional partnerships, transcript verification, or
                  compliance? Reach our legal and academic coordinators.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/dashboard/contact"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                Contact Coordinators
              </Link>
              <Link
                href="/privacy"
                className={`lg:hidden inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                  isDark
                    ? 'border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                    : 'border-zinc-300 text-zinc-800 hover:bg-white'
                }`}
              >
                Privacy
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}