
export interface EnrollmentFormData {
  programType: string;
  fieldOfStudy?: string;
  purpose: string;
  level: string;
  language: string;
  careerBio: string;
}

export interface EnrolledResearchCardData {
  id: string;
  fieldOfStudy: string;
  description: string;
  purpose: string;
  level: string;
  language: string;
  careerBio: string;
  status: string;
  completionPercentage: number;
  totalLectures: number;
  completedLectures: number;
  enrollmentDate: string;
 
}

export const INITIAL_MOCK_ENROLLED_RESEARCH: EnrolledResearchCardData[] = [
  {
    id: 'prog_eng_01',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Working',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Completed',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
  
  {
    id: 'prog_eng_02',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Business',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'In_Progress',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
   {
    id: 'prog_eng_03',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Academic',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Not_Started',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
   {
    id: 'prog_eng_04',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Academic',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Completed',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
   {
    id: 'prog_eng_05',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Academic',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Completed',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
   {
    id: 'prog_eng_06',
    fieldOfStudy: 'Market Research About Fle School',
    description: 'A rigorous four-year undergraduate program focusing on distributed software engineering, deep learning optimization, high-throughput cloud databases, and autonomous AI agents.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Academic',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Completed',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },

];
