'use client';
import { useState, useMemo } from 'react';
import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
import DashboardContent from '@/app/components/dashboard/DashboardContent';
import { useTheme } from '@/app/context/ThemeContext';
import { EnrolledProgramCardData, INITIAL_MOCK_ENROLLED_PROGRAMS } from './academyService';
import { ProgramEnrollmentForm } from './ProgramEnrollmentForm';
import { EnrolledProgramCard } from './EnrolledProgramCard';
import { PlusIcon, MagnifyingGlassIcon, SparklesIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import IsCreatingProgram from '../settings/IsCreatingProgram';

export default function AcademyCoursesPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Active Tab State: 'enrolled' or 'enroll_new'
  const [activeTab, setActiveTab] = useState<'enrolled' | 'enroll_new'>('enrolled');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCreating, setIsCreating] = useState<boolean>(true);
  const [enrolledPrograms, setEnrolledPrograms] = useState<EnrolledProgramCardData[]>(INITIAL_MOCK_ENROLLED_PROGRAMS);

  // Filtered Programs Search
  const filteredPrograms = useMemo(() => {
    if (!searchQuery.trim()) return enrolledPrograms;
    const q = searchQuery.toLowerCase();
    return enrolledPrograms.filter(
      (p) =>
        p.purpose.toLowerCase().includes(q) || p.language.toLowerCase().includes(q) ||
        p.level.toLowerCase().includes(q) || p.status.toLowerCase().includes(q) ||
        (p.fieldOfStudy && p.fieldOfStudy.toLowerCase().includes(q))
    );
  }, [enrolledPrograms, searchQuery]);

  return (
    <DashboardLayout>
      <DashboardContent
        title=""
        description=""
      >
        <div className="max-w-7xl mx-auto -mt-6  space-y-6">

      {/* PAGE BANNER */}
          <div
            className={`relative overflow-hidden rounded-2xl p-8 border ${
              isDark
                ? 'bg-linear-to-br from-zinc-900 via-zinc-900/90 to-emerald-950/30 border-zinc-700'
                : 'bg-linear-to-br from-white via-emerald-50/50 to-emerald-100/30 border-zinc-300'
            } shadow`}
          >

            <div className="relative z-10 flex flex-col lg:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border 
                border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wide">
                  <SparklesIcon className="w-4 h-4" /> InfoBeatLive AI Faculty Of Programs
                </div>
                <h1 className={`text-xl sm:text-3xl tracking-tight ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
                  Academic Study Programs & Subjects
                </h1>
                <p className={`text-sm max-w-2xl ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  Enroll in accredited global programs and track your customized study roadmaps.<br/>
                 

                </p>
              </div>

              {/* ENROLL IN NEW PROGRAM BUTTON (ALWAYS ON RIGHT) */}
              <button
                type="button"
                onClick={() => setActiveTab('enroll_new')}
                className="shrink-0 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs flex items-center gap-2 shadow-xl shadow-emerald-500/20 transition-all"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Enroll in New Program</span>
              </button>

            </div>

             {/* {isCreating && (<div className='flex justify-center'>  */}  {/* </div>)} */}
             
            <IsCreatingProgram  
            onClose={() => setIsCreating(false)}/> 

          </div>

          {/* TAB BAR & CONDITIONAL SEARCH BAR */}
          <div className={`flex flex-row flex-wrap md:items-center rounded-xl justify-between gap-4 border 
            ${isDark ? 'border-zinc-700' : 'border-zinc-300'} p-4`}>
            {/* TABS */}
            <div className="flex flex-row flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('enrolled')}
                className={`px-5 py-2.5 rounded-xl text-xs max-sm:w-full font-extrabold transition-all flex items-center gap-2 ${
                  activeTab === 'enrolled'
                    ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
                    : isDark ? 'bg-zinc-900 border border-zinc-700  text-zinc-400 hover:text-zinc-200' : 'bg-zinc-100 border border-zinc-300  text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <BookOpenIcon className="w-4 h-4" />
                <span>Enrolled Programs ({enrolledPrograms.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('enroll_new')}
                className={`px-5  py-2.5 rounded-xl text-xs max-sm:w-full font-extrabold transition-all flex items-center gap-2 ${
                  activeTab === 'enroll_new'
                    ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
                    : isDark ? 'bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-zinc-200' : 'bg-zinc-100 border border-zinc-300 text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <PlusIcon className="w-4 h-4" />
                <span>Enroll in New Program</span>
              </button>

            </div>

            {/* SEARCH BAR (APPEARS ONLY IN ENROLLED TAB) */}
            {activeTab === 'enrolled' && (
              <div className="relative flex flex-1 w-full md:w-80">
                <MagnifyingGlassIcon className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search programs, majors, or schools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                    isDark ? 'bg-zinc-900/80 border-zinc-700 text-zinc-100' : 'bg-white border-zinc-300 text-zinc-900'
                  }`}
                />
              </div>
            )}
          </div>

          {/* TAB CONTENT 1: ENROLLED PROGRAMS GRID */}
          {activeTab === 'enrolled' && (
            <div>
              {filteredPrograms.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPrograms.map((prog) => (  <EnrolledProgramCard key={prog.id} program={prog as any} />  ))}
                </div>
              ) : (
                
               <ProgramEnrollmentForm
               userId={''}
               onCancel={() => setActiveTab('enrolled')}
               onCreated={() => {}}
            />
              )}
            </div>
          )}

          {/* TAB CONTENT 2: ENROLL IN NEW PROGRAM FORM */}
          {activeTab === 'enroll_new' && (
             <ProgramEnrollmentForm
               userId={ ''}
               onCancel={() => setActiveTab('enrolled')}
               onCreated={() => {}}
              />
          )}

        </div>
      </DashboardContent>
    </DashboardLayout>
  );
}



// 'use client';
// import { useState, useEffect, useMemo, useCallback } from 'react';
// import DashboardLayout from '@/app/components/dashboard/DashboardLayout';
// import DashboardContent from '@/app/components/dashboard/DashboardContent';
// import { useTheme } from '@/app/context/ThemeContext';
// import {
//   programApi,
//   type AcademicLevel,
//   type Program,
//   type ProgramType,
//   type TopicStatus,
// } from '@/app/utils/programs/programApi';
// import { ProgramEnrollmentForm } from './ProgramEnrollmentForm';
// import { EnrolledProgramCard } from './EnrolledProgramCard';
// import {
//   PlusIcon,
//   MagnifyingGlassIcon,
//   SparklesIcon,
//   BookOpenIcon,
// } from '@heroicons/react/24/outline';
// import Cookies from 'js-cookie';
//import IsCreatingProgram from '../settings/IsCreatingProgram';

// interface LevelFilterOption {
//   value: AcademicLevel;
//   label: string;
// }

// const LEVELS_BY_TYPE: Record<ProgramType, LevelFilterOption[]> = {
//   PROGRAM: [
//     { value: 'K-12', label: 'K-12 (Grades 1–12)' },
//     { value: 'DEGREE', label: 'DEGREE (Undergraduate)' },
//     { value: 'MASTERS', label: 'MASTERS (Postgraduate)' },
//     { value: 'PHD', label: 'PHD (Doctoral)' },
//   ],
//   COURSES: [
//     { value: 'BEGINNER', label: 'BEGINNER' },
//     { value: 'INTERMEDIATE', label: 'INTERMEDIATE' },
//     { value: 'ADVANCED', label: 'ADVANCED' },
//   ],
//   RESEARCH: [
//     { value: 'WORKING', label: 'WORKING' },
//     { value: 'BUSINESS', label: 'BUSINESS' },
//     { value: 'ACADEMIC', label: 'ACADEMIC' },
//   ],
//   LIBRARY: [
//     { value: 'LEARNING', label: 'LEARNING' },
//     { value: 'RESEARCH', label: 'RESEARCH' },
//   ],
//   CONSULTATION: [],
// };

// const ALL_LEVEL_OPTIONS: LevelFilterOption[] = [
//   { value: 'K-12', label: 'K-12' },
//   { value: 'DEGREE', label: 'DEGREE' },
//   { value: 'MASTERS', label: 'MASTERS' },
//   { value: 'PHD', label: 'PHD' },
//   { value: 'BEGINNER', label: 'BEGINNER' },
//   { value: 'INTERMEDIATE', label: 'INTERMEDIATE' },
//   { value: 'ADVANCED', label: 'ADVANCED' },
//   { value: 'WORKING', label: 'WORKING' },
//   { value: 'BUSINESS', label: 'BUSINESS' },
//   { value: 'ACADEMIC', label: 'ACADEMIC' },
//   { value: 'LEARNING', label: 'LEARNING' },
//   { value: 'RESEARCH', label: 'RESEARCH' },
// ];

// export default function AcademyCoursesPage() {
//   const { theme } = useTheme();
//   const isDark = theme === 'dark';

//   // Active Tab State: 'enrolled' or 'enroll_new'
//   const [activeTab, setActiveTab] = useState<'enrolled' | 'enroll_new'>('enrolled');
//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [selectedType, setSelectedType] = useState<ProgramType | 'ALL'>('ALL');
//   const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
//   const [selectedStatus, setSelectedStatus] = useState<TopicStatus | 'ALL'>('ALL');

//   const [enrolledPrograms, setEnrolledPrograms] = useState<Program[]>([]);
//   const [isLoading, setIsLoading] = useState<boolean>(true);
//   const [isCreating, setIsCreating] = useState<boolean>(true);
//   const [errorMsg, setErrorMsg] = useState<string | null>(null);
//   const userId = Cookies.get('userId') as string | undefined;

//   const availableLevels = useMemo<LevelFilterOption[]>(() => {
//     if (selectedType === 'ALL') {
//       return ALL_LEVEL_OPTIONS;
//     }
//     return LEVELS_BY_TYPE[selectedType] ?? [];
//   }, [selectedType]);

//   const handleTypeChange = (nextType: ProgramType | 'ALL') => {
//     setSelectedType(nextType);
//     setSelectedLevel('ALL');
//   };

//   const fetchPrograms = useCallback(async () => {
//     if (!userId) return;
//     setIsLoading(true);
//     setErrorMsg(null);

//     try {
//       const response = await programApi.getAll(userId, {
//         ...(selectedType !== 'ALL' ? { programType: selectedType } : {}),
//         ...(selectedLevel !== 'ALL'
//           ? { level: selectedLevel as AcademicLevel }
//           : {}),
//         ...(selectedStatus !== 'ALL' ? { status: selectedStatus } : {}),
//         page: 1,
//         limit: 50,
//       });

//       setEnrolledPrograms(response.items ?? []);
//     } catch (err) {
//       setErrorMsg(
//         err instanceof Error ? err.message : 'Failed to load enrolled programs.'
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   }, [userId, selectedType, selectedLevel, selectedStatus]);

//   useEffect(() => {
//     fetchPrograms();
//   }, [fetchPrograms]);

//   // Filtered Programs Search + Type/Level/Status refinement
//   const filteredPrograms = useMemo(() => {
//     const q = searchQuery.trim().toLowerCase();

//     return enrolledPrograms.filter((p) => {
//       const matchesType =
//         selectedType === 'ALL' || p.programType === selectedType;
//       const matchesLevel =
//         selectedLevel === 'ALL' ||
//         p.level.toLowerCase() === selectedLevel.toLowerCase();
//       const matchesStatus =
//         selectedStatus === 'ALL' || p.status === selectedStatus;

//       if (!matchesType || !matchesLevel || !matchesStatus) {
//         return false;
//       }

//       if (!q) return true;

//       return (
//         p.title.toLowerCase().includes(q) ||
//         p.description.toLowerCase().includes(q) ||
//         p.purpose.toLowerCase().includes(q) ||
//         p.language.toLowerCase().includes(q) ||
//         p.level.toLowerCase().includes(q) ||
//         p.status.toLowerCase().includes(q) ||
//         (p.fieldOfStudy && p.fieldOfStudy.toLowerCase().includes(q))
//       );
//     });
//   }, [enrolledPrograms, searchQuery, selectedType, selectedLevel, selectedStatus]);

//   const handleProgramCreated = (createdProgram: Program) => {
//     setEnrolledPrograms((prev) => [createdProgram, ...prev]);
//     setActiveTab('enrolled');
//     fetchPrograms();
//   };

//   return (
//     <DashboardLayout>
//       <DashboardContent title="" description="">
//         <div className="max-w-7xl mx-auto -mt-6 space-y-6">
//           {/* PAGE BANNER */}
//           <div
//             className={`relative overflow-hidden rounded-2xl p-8 border ${
//               isDark
//                 ? 'bg-linear-to-br from-zinc-900 via-zinc-900/90 to-emerald-950/30 border-zinc-700'
//                 : 'bg-linear-to-br from-white via-emerald-50/50 to-emerald-100/30 border-zinc-300'
//             } shadow`}
//           >
//             <div className="relative z-10 flex flex-col lg:flex-row md:items-center justify-between gap-6">
//               <div className="space-y-2">
//                 <div
//                   className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border 
//                 border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wide"
//                 >
//                   <SparklesIcon className="w-4 h-4" /> InfoBeatLive AI Faculty Of
//                   Programs
//                 </div>
//                 <h1
//                   className={`text-xl sm:text-3xl tracking-tight ${
//                     isDark ? 'text-zinc-100' : 'text-zinc-900'
//                   }`}
//                 >
//                   Academic Study Programs & Subjects
//                 </h1>
//                 <p
//                   className={`text-sm max-w-2xl ${
//                     isDark ? 'text-zinc-300' : 'text-zinc-600'
//                   }`}
//                 >
//                   Enroll in accredited global programs and track your customized
//                   study roadmaps.
//                 </p>
//               </div>

//               {/* ENROLL IN NEW PROGRAM BUTTON (ALWAYS ON RIGHT) */}
//               <button
//                 type="button"
//                 onClick={() => setActiveTab('enroll_new')}
//                 className="shrink-0 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs flex items-center gap-2 shadow-xl shadow-emerald-500/20 transition-all"
//               >
//                 <PlusIcon className="w-4 h-4" />
//                 <span>Enroll in New Program</span>
//               </button>
//             </div>


//              {isCreating && (<div className='flex justify-center'> </div>)}

//               <IsCreatingProgram  
//               onClose={() => setIsCreating(false)}/> 

//           </div>

//           {/* TAB BAR & CONDITIONAL SEARCH + FILTERS */}
//           <div
//             className={`flex flex-col gap-4 rounded-xl border ${
//               isDark ? 'border-zinc-700' : 'border-zinc-300'
//             } p-4`}
//           >
//             <div className="flex flex-row flex-wrap md:items-center justify-between gap-4">
//               {/* TABS */}
//               <div className="flex flex-row flex-wrap items-center gap-2">
//                 <button
//                   type="button"
//                   onClick={() => setActiveTab('enrolled')}
//                   className={`px-5 py-2.5 rounded-xl text-xs max-sm:w-full font-extrabold transition-all flex items-center gap-2 ${
//                     activeTab === 'enrolled'
//                       ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
//                       : isDark
//                         ? 'bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-zinc-200'
//                         : 'bg-zinc-100 border border-zinc-300 text-zinc-600 hover:text-zinc-900'
//                   }`}
//                 >
//                   <BookOpenIcon className="w-4 h-4" />
//                   <span>Enrolled Programs ({filteredPrograms.length})</span>
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => setActiveTab('enroll_new')}
//                   className={`px-5 py-2.5 rounded-xl text-xs max-sm:w-full font-extrabold transition-all flex items-center gap-2 ${
//                     activeTab === 'enroll_new'
//                       ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20'
//                       : isDark
//                         ? 'bg-zinc-900 border border-zinc-700 text-zinc-400 hover:text-zinc-200'
//                         : 'bg-zinc-100 border border-zinc-300 text-zinc-600 hover:text-zinc-900'
//                   }`}
//                 >
//                   <PlusIcon className="w-4 h-4" />
//                   <span>Enroll in New Program</span>
//                 </button>
//               </div>

//               {/* SEARCH BAR (APPEARS ONLY IN ENROLLED TAB) */}
//               {activeTab === 'enrolled' && (
//                 <div className="relative flex flex-1 w-full md:w-80">
//                   <MagnifyingGlassIcon className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
//                   <input
//                     type="text"
//                     placeholder="Search programs, subjects, languages, or levels..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
//                       isDark
//                         ? 'bg-zinc-900/80 border-zinc-700 text-zinc-100'
//                         : 'bg-white border-zinc-300 text-zinc-900'
//                     }`}
//                   />
//                 </div>
//               )}
//             </div>

//             {/* FILTER CONTROLS (IN ENROLLED TAB) */}
//             {activeTab === 'enrolled' && (
//               <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-3 pt-1">
//                 <select
//                   value={selectedType}
//                   onChange={(e) =>
//                     handleTypeChange(e.target.value as ProgramType | 'ALL')
//                   }
//                   className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none ${
//                     isDark
//                       ? 'bg-zinc-950 border-zinc-700 text-zinc-200'
//                       : 'bg-zinc-50 border-zinc-300 text-zinc-800'
//                   }`}
//                 >
//                   <option value="ALL">All Types</option>
//                   <option value="PROGRAM">PROGRAM</option>
//                   <option value="COURSES">COURSES</option>
//                   <option value="RESEARCH">RESEARCH</option>
//                   <option value="LIBRARY">LIBRARY</option>
//                   <option value="CONSULTATION">CONSULTATION</option>
//                 </select>

//                 <select
//                   value={selectedLevel}
//                   disabled={availableLevels.length === 0}
//                   onChange={(e) => setSelectedLevel(e.target.value)}
//                   className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none disabled:opacity-60 ${
//                     isDark
//                       ? 'bg-zinc-950 border-zinc-700 text-zinc-200'
//                       : 'bg-zinc-50 border-zinc-300 text-zinc-800'
//                   }`}
//                 >
//                   <option value="ALL">
//                     {availableLevels.length === 0
//                       ? 'No Levels for CONSULTATION'
//                       : 'All Levels'}
//                   </option>
//                   {availableLevels.map((lvl) => (
//                     <option key={lvl.value} value={lvl.value}>
//                       {lvl.label}
//                     </option>
//                   ))}
//                 </select>

//                 <select
//                   value={selectedStatus}
//                   onChange={(e) =>
//                     setSelectedStatus(e.target.value as TopicStatus | 'ALL')
//                   }
//                   className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold focus:outline-none ${
//                     isDark
//                       ? 'bg-zinc-950 border-zinc-700 text-zinc-200'
//                       : 'bg-zinc-50 border-zinc-300 text-zinc-800'
//                   }`}
//                 >
//                   <option value="ALL">All Statuses</option>
//                   <option value="pending">Pending</option>
//                   <option value="not_started">Not Started</option>
//                   <option value="in_progress">In Progress</option>
//                   <option value="completed">Completed</option>
//                 </select>
//               </div>
//             )}
//           </div>

//           {/* TAB CONTENT 1: ENROLLED PROGRAMS GRID */}
//           {activeTab === 'enrolled' && (
//             <div>
//               {errorMsg && (
//                 <div className="p-4 rounded-xl border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-semibold mb-4">
//                   {errorMsg}
//                 </div>
//               )}

//               {isLoading ? (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {[1, 2, 3].map((n) => (
//                     <div
//                       key={n}
//                       className={`h-48 rounded-2xl border animate-pulse ${
//                         isDark
//                           ? 'bg-zinc-900/50 border-zinc-800'
//                           : 'bg-zinc-100 border-zinc-200'
//                       }`}
//                     />
//                   ))}
//                 </div>
//               ) : filteredPrograms.length > 0 ? (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {filteredPrograms.map((prog) => (
//                     <EnrolledProgramCard key={prog.id} program={prog as any} />
//                   ))}
//                 </div>
//               ) : (
//                 <div
//                   className={`p-8 rounded-2xl border text-center space-y-4 ${
//                     isDark
//                       ? 'bg-zinc-900/50 border-zinc-700 text-zinc-300'
//                       : 'bg-white border-zinc-300 text-zinc-700'
//                   }`}
//                 >
//                   <p className="text-sm font-semibold">
//                     No matching enrolled programs found.
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => setActiveTab('enroll_new')}
//                     className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs inline-flex items-center gap-2"
//                   >
//                     <PlusIcon className="w-4 h-4" />
//                     <span>Enroll in a New Program</span>
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* TAB CONTENT 2: ENROLL IN NEW PROGRAM FORM */}
//           {activeTab === 'enroll_new' && (
//             <ProgramEnrollmentForm
//               userId={userId ?? ''}
//               onCancel={() => setActiveTab('enrolled')}
//               onCreated={handleProgramCreated}
//             />
//           )}
//         </div>
//       </DashboardContent>
//     </DashboardLayout>
//   );
// }

