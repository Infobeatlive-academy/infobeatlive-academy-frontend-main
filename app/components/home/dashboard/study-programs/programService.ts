
export interface StudyProgram {
  id: string;
  userId: string;

  status: string;
  duration: string;
  fieldOfStudy: string;
  description?: string;
  language: string;
  totalLectures?: number;
  completedLectures?: number;
  completionPercentage?: number;

  createdAt: string;
  updatedAt: string;
}

export const INITIAL_MOCK_STUDY_PROGRAMS: StudyProgram[] = [
  {
    id: 'study_prog_01',
    userId: 'user_001',

    status: 'Completed',
    duration: '30',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },
  {
    id: 'study_prog_02',
    userId: 'user_001',

    status: 'In_Progress',
    duration: '15',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },
  {
   id: 'study_prog_03',
    userId: 'user_001',

    status: 'Not_Started',
    duration: '45',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },
   {
    id: 'study_prog_04',
    userId: 'user_001',

    status: 'Completed',
    duration: '30',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },
   {
    id: 'study_prog_05',
    userId: 'user_001',

    status: 'Completed',
    duration: '30',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },
  {
    id: 'study_prog_06',
    userId: 'user_001',

    status: 'completed',
    duration: '30',
    fieldOfStudy: 'Computer Science & Career Intelligence',
    description:`A structured study program designed to guide students in selecting career paths, understanding academic 
    requirements, and aligning lifestyle expectations.`,
    language: 'English',
    
    completedLectures:3,
    totalLectures: 12,
    completionPercentage: 35,

    createdAt: '2026-01-01',
    updatedAt: '2026-01-10',

  },

];
