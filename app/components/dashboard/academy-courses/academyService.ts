export interface EnrollmentFormData {
  programType: string;
  fieldOfStudy?: string;
  purpose: string;
  level: string;
  language: string;
  careerBio: string;
}

export interface EnrolledProgramCardData {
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


export const INITIAL_MOCK_ENROLLED_PROGRAMS: EnrolledProgramCardData[] = [
  {
    id: 'prog_eng_01',
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Degree',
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
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Masters',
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
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'PHD',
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
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Degree',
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
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Degree',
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
    fieldOfStudy: 'Computer Science',
    description: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    purpose: 'I am currently a university student Studying computer science',
    level: 'Degree',
    language: 'English',
    careerBio: 'Senior Full-Stack and Backend Engineer with over six years of experience designing and scaling web architectures, microservices, real-time messaging systems, and enterprise cloud applications.',
    status: 'Completed',
    completionPercentage:  35,
    totalLectures: 8,
    completedLectures: 3,
    enrollmentDate: '2025-09-01',
   },
 
];
