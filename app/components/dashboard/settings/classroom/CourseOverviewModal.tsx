'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  XMarkIcon,
  AcademicCapIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

export interface CourseCombinationItem {
  id: string;
  code: string;
  name: string;
  type: 'mandatory' | 'selective';
  isDefaultSelected?: boolean;
}

export interface LectureTopic {
  id: string;
  lectureNumber: number;
  title: string;
  description: string;
  duration: string;
  status: 'completed' | 'in_progress' | 'upcoming';
}

export interface ExamTestRecord {
  id: string;
  title: string;
  type: 'exam' | 'test';
  sessionSemester: string;
  date: string;
  token: string;
  score?: string;
  status: 'passed' | 'failed' | 'pending';
}

export interface AcademicOverviewApiResponse {
  programName: string;
  selectedCourseName: string;
  enrolledDate: string;
  expectedGraduationDate: string;
  totalYears: number;
  currentYear: number;
  totalSemesters: number;
  currentSemester: number;
  lectureCount: number;
  totalExamsCount: number;
  totalTestsCount: number;
  upcomingExamCountdownSeconds: number;
  upcomingTestCountdownSeconds: number;
  mandatoryCourses: CourseCombinationItem[];
  selectiveCourses: CourseCombinationItem[];
  lecturesList: LectureTopic[];
  pastRecords: ExamTestRecord[];
}

// Simulated Backend API Payload
const MOCK_ACADEMIC_API_RESPONSE: AcademicOverviewApiResponse = {
  programName: 'Computer Science',
  selectedCourseName: 'Advanced Distributed Systems',
  enrolledDate: 'October 15, 2023',
  expectedGraduationDate: 'August 28, 2027',
  totalYears: 4,
  currentYear: 3,
  totalSemesters: 8,
  currentSemester: 5,
  lectureCount: 48,
  totalExamsCount: 8,
  totalTestsCount: 16,
  upcomingExamCountdownSeconds: 86400, // 24 hours (Clickable when reaches 0)
  upcomingTestCountdownSeconds: 0,     // 0 seconds (Currently Active & Clickable)
  mandatoryCourses: [
    { id: 'm1', code: 'PHY-301', name: 'Quantum Physics & Semiconductor Physics', type: 'mandatory', isDefaultSelected: true },
    { id: 'm2', code: 'CHM-201', name: 'Physical Chemistry & Molecular Modeling', type: 'mandatory', isDefaultSelected: true },
    { id: 'm3', code: 'MTH-302', name: 'Discrete Mathematics & Dynamic Systems', type: 'mandatory', isDefaultSelected: true },
    { id: 'm4', code: 'CSC-311', name: 'Data Structures, Memory & Algorithm Complexity', type: 'mandatory', isDefaultSelected: true },
 
    { id: 's1', code: 'CSC-320', name: 'Neural Network Architectures & Deep Learning', type: 'selective', isDefaultSelected: false },
    { id: 's2', code: 'CSC-322', name: 'Distributed Consensus & Blockchain Systems', type: 'selective', isDefaultSelected: false },
    { id: 's3', code: 'MTH-310', name: 'Stochastic Calculus & Matrix Decompositions', type: 'selective', isDefaultSelected: false },
    { id: 's4', code: 'ENG-305', name: 'Technical Systems Writing & Engineering Ethics', type: 'selective', isDefaultSelected: false },

  ],
  selectiveCourses: [
    { id: 's1', code: 'CSC-320', name: 'Neural Network Architectures & Deep Learning', type: 'selective', isDefaultSelected: false },
    { id: 's2', code: 'CSC-322', name: 'Distributed Consensus & Blockchain Systems', type: 'selective', isDefaultSelected: false },
    { id: 's3', code: 'MTH-310', name: 'Stochastic Calculus & Matrix Decompositions', type: 'selective', isDefaultSelected: false },
    { id: 's4', code: 'ENG-305', name: 'Technical Systems Writing & Engineering Ethics', type: 'selective', isDefaultSelected: false },
    //{ id: 's5', code: 'STA-301', name: 'Bayesian Probability & Telemetry Analysis', type: 'selective', isDefaultSelected: false }
  ],
  lecturesList: [
    { id: 't1', lectureNumber: 1, title: 'Introduction to Microservices & Geo-Distributed Nodes', description: 'Overview of decoupled monoliths, high availability paradigms, and service meshes.', duration: '60 mins', status: 'completed' },
    { id: 't2', lectureNumber: 2, title: 'REST, gRPC & High-Throughput Protobuf Protocols', description: 'Comparative benchmark analysis between JSON over HTTP/2 and binary RPC serialization.', duration: '60 mins', status: 'completed' },
    { id: 't3', lectureNumber: 3, title: 'Vector Indexing Engine Architecture (HNSW & IVF-PQ)', description: 'Indexing high-dimensional embeddings for real-time similarity search engines.', duration: '60 mins', status: 'in_progress' },
    { id: 't4', lectureNumber: 4, title: 'Distributed State Replication via Raft Consensus', description: 'Leader election, log replication, and atomic state recovery in partition scenarios.', duration: '60 mins', status: 'upcoming' },
    { id: 't5', lectureNumber: 5, title: 'PostgreSQL Sharding & Distributed Database Engines', description: 'Horizontal sharding keys, connection pooling, and multi-region database sync.', duration: '60 mins', status: 'upcoming' },
    { id: 't6', lectureNumber: 6, title: 'Asynchronous Event Bus Integration with Kafka & NATS', description: 'Event-driven streaming, dead-letter queues, and exactly-once processing guarantees.', duration: '60 mins', status: 'upcoming' },
    { id: 't7', lectureNumber: 7, title: 'Containerization & Cloud Native Orchestration with Docker', description: 'Multi-stage Docker builds, image hardening, and cloud runtime container setups.', duration: '60 mins', status: 'upcoming' },
    { id: 't8', lectureNumber: 8, title: 'Zero-Trust API Security, OAuth2 & JWT Verification', description: 'Cryptographic token validation, public/private key rotation, and API gateway routing.', duration: '60 mins', status: 'upcoming' },
    { id: 't9', lectureNumber: 9, title: 'Autonomous AI Multi-Agent Handshakes & Task Dispatch', description: 'Orchestrating AI agents with structured schema exchanges and fallback mechanisms.', duration: '60 mins', status: 'upcoming' },
    { id: 't10', lectureNumber: 10, title: 'Telemetry, Observability & Distributed Tracing', description: 'Tracing requests across microservice pipelines using OpenTelemetry and Prometheus.', duration: '60 mins', status: 'upcoming' },
    { id: 't11', lectureNumber: 11, title: 'Fault Injection, Chaos Engineering & Resiliency Testing', description: 'Simulating latency spikes, network drops, and graceful system degradation.', duration: '60 mins', status: 'upcoming' },
    { id: 't12', lectureNumber: 12, title: 'Final Capstone System Review & Production Deployment', description: 'End-to-end cloud deployment, load testing, and production handover certification.', duration: '60 mins', status: 'upcoming' }
  ],
  pastRecords: [
    { id: 'r1', title: 'Mid-Term Assessment Test 01', type: 'test', sessionSemester: 'Semester 5 (Session 2025/2026)', date: 'Nov 12, 2025', token: 'TKN-9942-88', score: '94/100', status: 'passed' },
    { id: 'r2', title: 'Mid-Term Assessment Test 02', type: 'test', sessionSemester: 'Semester 5 (Session 2025/2026)', date: 'Dec 18, 2025', token: 'TKN-4110-32', score: '88/100', status: 'passed' },
    { id: 'r3', title: 'Semester 4 Final Examinations', type: 'exam', sessionSemester: 'Semester 4 (Session 2024/2025)', date: 'June 04, 2025', token: 'EXM-8821-01', score: 'A (4.85 GPA)', status: 'passed' }
  ]
};

interface CourseOverviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CourseOverviewModal: React.FC<CourseOverviewModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<'program' | 'lecture' | 'academic'>('program');
  const [apiData, setApiData] = useState<AcademicOverviewApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Selected Selective Courses State
  const [selectedSelectives, setSelectedSelectives] = useState<string[]>([]);
  
  // Accordion Toggles for Past Records
  const [isPastRecordsOpen, setIsPastRecordsOpen] = useState<boolean>(false);

  // Countdown Timers State
  const [examTimer, setExamTimer] = useState<number>(0);
  const [testTimer, setTestTimer] = useState<number>(0);

  // Simulate API Data Fetching
  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      const timer = setTimeout(() => {
        setApiData(MOCK_ACADEMIC_API_RESPONSE);
        setSelectedSelectives(
          MOCK_ACADEMIC_API_RESPONSE.selectiveCourses
            .filter((c) => c.isDefaultSelected)
            .map((c) => c.id)
        );
        setExamTimer(MOCK_ACADEMIC_API_RESPONSE.upcomingExamCountdownSeconds);
        setTestTimer(MOCK_ACADEMIC_API_RESPONSE.upcomingTestCountdownSeconds);
        setIsLoading(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Countdown Interval Simulation
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setExamTimer((prev) => (prev > 0 ? prev - 1 : 0));
      setTestTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-lg">
      <div className={`w-full max-w-4xl rounded-3xl border shadow-2xl overflow-hidden flex flex-col 
      max-h-[92vh] sm:max-h-[88vh] transition-all ${
        isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'}`}>
        
        <div className={`px-4 pb-1 border-b flex items-start justify-between gap-4 ${
          isDark ? 'border-zinc-700 bg-zinc-900/60' : 'border-zinc-300 bg-zinc-50' }`}>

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

        <div className="p-2 sm:p-4 overflow-y-auto flex-1 space-y-4">
          {isLoading ? (
            <div className="py-20 text-center space-y-3">
              <ArrowPathIcon className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
              <p className="text-xs text-zinc-500 font-mono">Syncing official academic record with server API...</p>
            </div>
          ) : (
            <>
             
              {activeTab === 'program' && (
                <div className="space-y-4">
                  
                  {/* Enrollment & Graduation Meta Card */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                      isDark ? 'bg-zinc-900/60 border-zinc-700' : 'bg-zinc-50 border-zinc-300'
                    }`}>
                      <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CalendarDaysIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Official Enrollment Date</p>
                        <p className="text-sm font-black text-emerald-400">{apiData?.enrolledDate}</p>
                      </div>
                    </div>

                    <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                      isDark ? 'bg-zinc-900/60 border-zinc-700' : 'bg-zinc-50 border-zinc-300'
                    }`}>
                      <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <CalendarDaysIcon  className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Latest Activity Date</p>
                        <p className="text-sm font-black text-emerald-400">{apiData?.expectedGraduationDate}</p>
                      </div>
                    </div>
                    {/*  */}
                    <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                      isDark ? 'bg-zinc-900/60 border-zinc-700' : 'bg-zinc-50 border-zinc-300'
                    }`}>
                      <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <AcademicCapIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Total Lectures Held</p>
                        <p className="text-sm font-black text-emerald-400">{apiData?.enrolledDate}</p>
                      </div>
                    </div>

                    <div className={`p-4 rounded-2xl border flex items-center gap-3 ${
                      isDark ? 'bg-zinc-900/60 border-zinc-700' : 'bg-zinc-50 border-zinc-300'
                    }`}>
                      <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <AcademicCapIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Total Lectures Counts</p>
                        <p className="text-sm font-black text-emerald-400">{apiData?.expectedGraduationDate}</p>
                      </div>
                    </div>
                  </div>

                     <div className={`p-3.5 rounded-2xl border space-y-2 ${
                            isDark ? 'bg-zinc-900/40 border-zinc-700' : 'bg-zinc-50 border-zinc-300'
                          }`}>
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-zinc-400 flex items-center gap-1.5">
                                <BookOpenIcon className="w-4 h-4 text-emerald-400" />
                                 Course Progress
                              </span>
                              <span className="font-mono font-black text-emerald-400">{35}%</span>
                            </div>
                  
                            {/* Progress Track */}
                            <div className="w-full h-2 bg-zinc-800/80 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-linear-to-r from-emerald-500 to-teal-400 transition-all
                                 duration-500 ease-out rounded-full"
                                style={{ width: `${35}%` }}
                              />
                            </div>
                  
                            <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
                              <span>{5} Completed</span>
                              <span>{12 - 5} Remaining</span>
                            </div>
                          </div>

                  {/* Course Combinations Section */}
                  <div className="space-y-5">
                    
                    {/* Mandatory Courses (4 Required) */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <ShieldCheckIcon className="w-4 h-4" /> 4 Total Lectures Lists
                        </h3>
                        <span className="text-[10px] font-mono text-zinc-500">Flex School • Lectures</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {apiData?.mandatoryCourses.map((course) => (
                          <div
                            key={course.id}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                              isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-zinc-50 border-zinc-300 shadow-sm'
                            }`}
                          >
                            <div className="space-y-0.5">
                              <span className="text-[10px] font-mono text-emerald-400 font-bold">{course.code}</span>
                              <p className="text-xs font-bold">{course.name}</p>
                            </div>
                            <CheckCircleIcon className="w-5 h-5 text-emerald-500 shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </div>
              )}

            </>
          )}
        </div>

      </div>
    </div>
  );
};


