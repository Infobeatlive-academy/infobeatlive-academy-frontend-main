export type DocProgramKey =
  | 'all'
  | 'PROGRAM'
  | 'COURSES'
  | 'LIBRARY'
  | 'RESEARCH'
  | 'CONSULTATION';

export interface ProgramGuide {
  key: Exclude<DocProgramKey, 'all'>;
  title: string;
  badge: string;
  tagline: string;
  summary: string;
  levels: string[];
  languagesNote: string;
  generationWindow: string;
  structureSpec: {
    semesters: string;
    lectureLength: string;
    topicsPerLecture: string;
    mediaIncluded: string;
    exams: string;
    certificate: string;
  };
  requiredFields: Array<{
    field: string;
    guidance: string;
    example: string;
  }>;
  steps: Array<{
    step: number;
    title: string;
    detail: string;
    uiCue: string;
  }>;
  demoWalkthrough: {
    scenarioTitle: string;
    samplePayload: Record<string, string>;
    expectedOutcome: string;
  };
  troubleshooting: Array<{
    issue: string;
    fix: string;
  }>;
}

export const PLATFORM_OVERVIEW = {
  name: 'InfoBeatLive Academy',
  platforms: ['Web Version', 'Android Version', 'iOS Version'],
  freeTrial: '1 lecture trial to evaluate quality before upgrading',
  authMethods: ['Email + Password (Name, Email, Password)'],
  accountActions: [
    'Update profile details',
    'Send feedback or contact support',
    'Delete account',
  ],
  links: {
    dashboard: '/dashboard/main',
    pricing: '/dashboard/pricing',
    privacy: '/dashboard/privacy',
    terms: '/dashboard/terms',
    contact: '/dashboard/contact',
  },
};

export const PROGRAM_GUIDES: ProgramGuide[] = [
  {
    key: 'PROGRAM',
    title: 'Academic Programs',
    badge: 'Degree & K–12 Mastery',
    tagline: 'Structured multi-semester academic curricula with exams and completion certificates.',
    summary:
      'Designed for university students, extra-lesson learners, and dedicated self-studiers mastering subjects such as Mathematics, Physics, Chemistry, Biology, and Geography from start to finish without manual re-prompting.',
    levels: ['Grade 1–12', "Bachelor's Degree", 'Master’s', 'PhD'],
    languagesNote: '100+ supported languages',
    generationWindow: 'Up to 30 minutes for full curriculum & initial structure readiness',
    structureSpec: {
      semesters: 'Multi-semester progression with lectures per semester',
      lectureLength: '60-minutes core lectures',
      topicsPerLecture: 'Up to 12 topics (5–10 minutes each, flexible resume)',
      mediaIncluded: 'Human-like audio, visuals, diagrams, and clear explanations',
      exams: 'Practice & mastery exams after completing semesters with instant results',
      certificate: 'Certificate awarded upon completion',
    },
    requiredFields: [
      { field: 'Program Type', guidance: 'Select PROGRAM.', example: 'PROGRAM' },
      { field: 'Name / Subject', guidance: 'Academic discipline to master.', example: 'Cell Biology & Genetics' },
      { field: 'Purpose', guidance: 'Academic study, exam prep, or extra lessons.', example: 'Semester exam mastery & lab prep' },
      { field: 'Level', guidance: 'Pick Grade 1–12, Bachelor’s Degree, Master’s, or PhD.', example: "Bachelor's Degree" },
      { field: 'Language', guidance: 'Choose from 100+ supported languages.', example: 'English' },
      { field: 'Description', guidance: 'Specify learning style, focus areas, and personalization.', example: 'Focus on pathways, diagrams, and worked examples.' },
    ],
    steps: [
      { step: 1, title: 'Sign In & Open Dashboard', detail: 'Sign in with email/password or Google to land on your default dashboard.', uiCue: 'Click "Create New Program"' },
      { step: 2, title: 'Complete Curriculum Form', detail: 'Choose PROGRAM, subject name, purpose, academic level, language, and personalization notes.', uiCue: 'Submit form' },
      { step: 3, title: 'Track Generation Status', detail: 'Monitor status on the dashboard home card while the pipeline builds semesters and lectures (up to 30 minutes).', uiCue: 'Wait for Completed badge' },
      { step: 4, title: 'Enter the Classroom', detail: 'Open the lecture room to switch between light/dark themes, browse semesters, and play audio/visual topics.', uiCue: 'Click "Lecture"' },
      { step: 5, title: 'Complete Exams & Earn Certificate', detail: 'Take semester practice/mastery exams for instant scoring and unlock your completion certificate.', uiCue: 'Exams tab → Results' },
    ],
    demoWalkthrough: {
      scenarioTitle: 'Demo: Undergraduate Biology Track',
      samplePayload: {
        programType: 'PROGRAM',
        name: 'Molecular Biology',
        level: "Bachelor's Degree",
        language: 'English',
        purpose: 'University coursework & finals preparation',
        description: 'Include clear diagrams for transcription/translation and concise recap checklists.',
      },
      expectedOutcome:
        'Dashboard shows status transitioning to Completed; classroom loads Semester 1 lectures with 60-minute overviews, up to 12 topics (5–10 min each), audio/visuals, exams, and certificate eligibility.',
    },
    troubleshooting: [
      { issue: 'Card still shows creating status', fix: 'Allow up to 30 minutes for initial generation, then refresh the dashboard.' },
      { issue: '402 / quota prompt on creation or new topic generation', fix: 'Free trial covers 1 lecture; open /dashboard/pricing to upgrade or renew billing.' },
    ],
  },
  {
    key: 'COURSES',
    title: 'Specialized Courses',
    badge: 'Career & Technical Skills',
    tagline: 'Hands-on non-academic tracks with exams and completion certificates.',
    summary:
      'Built for Cybersecurity, Data Analytics, Machine Learning, Data Structures & Algorithms, and other practical courses. Uses the same classroom and dashboard workflow as Programs, tailored to your background.',
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    languagesNote: '100+ supported languages',
    generationWindow: 'Up to 30 minutes for full track structuring',
    structureSpec: {
      semesters: 'Structured modules/semesters with lectures per semester',
      lectureLength: '60-minutes core lectures',
      topicsPerLecture: 'Up to 12 topics (5–10 minutes each, resume anytime)',
      mediaIncluded: 'Audio narration, visuals, diagrams, and applied explanations',
      exams: 'Practical & mastery exams with instant results',
      certificate: 'Certificate awarded upon completion',
    },
    requiredFields: [
      { field: 'Program Type', guidance: 'Select COURSES.', example: 'COURSES' },
      { field: 'Name', guidance: 'Technical or career course title.', example: 'Data Structures & Algorithms' },
      { field: 'Purpose', guidance: 'Skill acquisition, interviews, or role transition.', example: 'Technical interview readiness' },
      { field: 'Level', guidance: 'Select Beginner, Intermediate, or Advanced.', example: 'Intermediate' },
      { field: 'Language', guidance: 'Choose preferred instruction language.', example: 'English' },
      { field: 'Description', guidance: 'Share current stack, experience, and preferred pacing.', example: 'Use TypeScript examples and complexity trade-offs.' },
    ],
    steps: [
      { step: 1, title: 'Sign In & Start Enrollment', detail: 'Authenticate via email/password or Google, then open the creation form from the dashboard.', uiCue: 'Click "Create New Program"' },
      { step: 2, title: 'Configure Course Scope', detail: 'Pick COURSES, enter course name, purpose, skill level, language, and experience notes.', uiCue: 'Submit form' },
      { step: 3, title: 'Wait for Completion', detail: 'Track progress on the dashboard list (up to 30 minutes) until generation finishes.', uiCue: 'Click "Lecture"' },
      { step: 4, title: 'Follow Audio-Visual Topics', detail: 'Study 1–2 topics per sitting in light or dark mode without re-prompting.', uiCue: 'Topic Lecture Panel' },
      { step: 5, title: 'Pass Exams & Claim Certificate', detail: 'Complete assessments for instant results and receive your course certificate.', uiCue: 'Exams tab → Certificate' },
    ],
    demoWalkthrough: {
      scenarioTitle: 'Demo: Intermediate Cybersecurity Track',
      samplePayload: {
        programType: 'COURSES',
        name: 'Applied Threat Detection & SOC Workflows',
        level: 'Intermediate',
        language: 'English',
        purpose: 'Transition from IT support to SOC analyst',
        description: 'Emphasize log triage diagrams, alert prioritization, and realistic scenarios.',
      },
      expectedOutcome:
        'Appears under your Courses view with structured lectures, audio/visual breakdowns, instant exam feedback, and certificate completion tracking.',
    },
    troubleshooting: [
      { issue: 'Topics feel too basic or too dense', fix: 'Create a follow-up course with a higher/lower level and explicit background in Description.' },
      { issue: 'Session interrupted mid-topic', fix: 'Re-open the Lecture room; completed and in-progress states persist across sessions.' },
    ],
  },
  {
    key: 'LIBRARY',
    title: 'Library (Guided Books)',
    badge: 'Book-by-Book Mastery',
    tagline: 'End-to-end structured lectures from publicly available books.',
    summary:
      'Uses the same dashboard cards, classroom, audio/visuals, and exam flow as Programs and Courses, focused on guiding you through a publicly available book from beginning to end.',
    levels: ['Learning', 'Research'],
    languagesNote: '100+ supported languages',
    generationWindow: 'Up to 30 minutes for chapter-to-lecture mapping',
    structureSpec: {
      semesters: 'Book sections/semesters mapped into lectures',
      lectureLength: '60-minutes core lectures',
      topicsPerLecture: 'Up to 12 topics (5–10 minutes each)',
      mediaIncluded: 'Audio walk-throughs, visuals, diagrams, and summaries',
      exams: 'Comprehension & mastery exams with instant results',
      certificate: 'Certificate awarded upon completion',
    },
    requiredFields: [
      { field: 'Program Type', guidance: 'Select LIBRARY.', example: 'LIBRARY' },
      { field: 'Name', guidance: 'Publicly available book title.', example: 'Introduction to Algorithms (Public Reference)' },
      { field: 'Purpose', guidance: 'Reading comprehension, exam support, or reference.', example: 'Full book walkthrough for coursework' },
      { field: 'Level', guidance: 'Choose Learning or Research style.', example: 'Learning' },
      { field: 'Language', guidance: 'Select output language.', example: 'English' },
      { field: 'Description', guidance: 'Specify chapters to emphasize or visual note style.', example: 'Break proofs into step-by-step visual intuition.' },
    ],
    steps: [
      { step: 1, title: 'Authenticate & Open Form', detail: 'Sign in with email/password or Google and open the creation modal/page.', uiCue: 'Click "Create New Program"' },
      { step: 2, title: 'Enter Book Metadata', detail: 'Choose LIBRARY, book name, purpose, Learning or Research style, language, and notes.', uiCue: 'Submit form' },
      { step: 3, title: 'Monitor Generation', detail: 'Wait up to 30 minutes on the dashboard until the book curriculum is ready.', uiCue: 'Click "Lecture"' },
      { step: 4, title: 'Read & Listen in Classroom', detail: 'Work through structured lectures and diagrams at your own pace in light or dark theme.', uiCue: 'Sidebar → Topics' },
      { step: 5, title: 'Verify Mastery', detail: 'Take available exams for instant results and complete your certificate track.', uiCue: 'Exams tab' },
    ],
    demoWalkthrough: {
      scenarioTitle: 'Demo: Guided Book Study Session',
      samplePayload: {
        programType: 'LIBRARY',
        name: 'Foundations of Statistical Inference',
        level: 'Learning',
        language: 'English',
        purpose: 'Structured cover-to-cover study',
        description: 'Include intuition checks and visual distributions before formal notation.',
      },
      expectedOutcome:
        'Book chapters convert into a sequential classroom syllabus with audio/visuals and instant exam checks.',
    },
    troubleshooting: [
      { issue: 'Unrecognized book edition', fix: 'Include author or edition context inside the Description field.' },
      { issue: 'Need deeper citations', fix: 'Pair your reading with a RESEARCH session for source-backed synthesis.' },
    ],
  },
  {
    key: 'RESEARCH',
    title: 'Academic Research',
    badge: 'Evidence & Synthesis',
    tagline: 'Lecture-formatted research findings without completion certificates.',
    summary:
      'Synthesizes books, sources, and academic/professional research into structured classroom lectures. Follows the same room UI as other types, but does not issue a completion certificate.',
    levels: ['Academic', 'Working Professional', 'Business Professional'],
    languagesNote: '100+ supported languages',
    generationWindow: 'Up to 30 minutes for synthesis & lecture structuring',
    structureSpec: {
      semesters: 'Research themes/semesters organized into lectures',
      lectureLength: '60-minutes core lectures',
      topicsPerLecture: 'Up to 12 topics (5–10 minutes each)',
      mediaIncluded: 'Audio briefs, visuals, comparison tables/diagrams',
      exams: 'Optional review checks; no credentialed certificate',
      certificate: 'No certificate (research briefing format)',
    },
    requiredFields: [
      { field: 'Program Type', guidance: 'Select RESEARCH.', example: 'RESEARCH' },
      { field: 'Name', guidance: 'Research topic or inquiry title.', example: 'Edge Inference Latency in Distributed Systems' },
      { field: 'Purpose', guidance: 'Literature review, policy brief, or architecture memo.', example: 'Benchmarking trade-offs for production rollout' },
      { field: 'Level', guidance: 'Academic, Working Professional, or Business Professional.', example: 'Working Professional' },
      { field: 'Language', guidance: 'Select preferred language.', example: 'English' },
      { field: 'Description', guidance: 'Define scope, constraints, methodologies, or questions.', example: 'Compare quantization methods and cold-start behavior.' },
    ],
    steps: [
      { step: 1, title: 'Sign In & Launch Form', detail: 'Access the dashboard via email/password or Google and start creation.', uiCue: 'Click "Create New Program"' },
      { step: 2, title: 'Define Research Brief', detail: 'Select RESEARCH, topic name, purpose, audience level, language, and constraints.', uiCue: 'Submit form' },
      { step: 3, title: 'Wait for Synthesis', detail: 'Allow up to 30 minutes for structured findings to compile on your dashboard.', uiCue: 'Click "Lecture"' },
      { step: 4, title: 'Review Findings in Classroom', detail: 'Inspect lecture-formatted findings with audio/visual aids in light or dark mode.', uiCue: 'Topic Lecture Panel' },
    ],
    demoWalkthrough: {
      scenarioTitle: 'Demo: Business & Technical Brief',
      samplePayload: {
        programType: 'RESEARCH',
        name: 'AI-Assisted Assessment Integrity',
        level: 'Business Professional',
        language: 'English',
        purpose: 'Executive decision brief',
        description: 'Highlight risks, mitigation controls, and adoption benchmarks.',
      },
      expectedOutcome:
        'Generates a lecture-style research room with structured findings and no completion certificate.',
    },
    troubleshooting: [
      { issue: 'Findings too broad', fix: 'Narrow the timeframe, domain, or target metric in Description.' },
      { issue: 'Looking for a certificate', fix: 'Certificates apply to PROGRAM, COURSES, and LIBRARY—not RESEARCH.' },
    ],
  },
  {
    key: 'CONSULTATION',
    title: 'Consultation & Advisory',
    badge: '15–60 Min Deep Dives',
    tagline: 'Focused academic & educational decision lectures—no certificate.',
    summary:
      'Built for academic path planning, degree/major decisions, and targeted deep-dive Q&A. Delivered as structured lectures tailored to your situation (15 to 60 minutes), with no certificate issued.',
    levels: ['15 Minutes', '30 Minutes', '45 Minutes', '60 Minutes'],
    languagesNote: '100+ supported languages',
    generationWindow: 'Up to 30 minutes for tailored advisory lecture generation',
    structureSpec: {
      semesters: 'Focused consultation modules/lectures',
      lectureLength: 'Tailored within 15–60 minute window',
      topicsPerLecture: 'Segmented decision & action topics',
      mediaIncluded: 'Audio guidance, visuals, and structured next steps',
      exams: 'Not required; no completion certificate',
      certificate: 'No certificate (advisory session)',
    },
    requiredFields: [
      { field: 'Program Type', guidance: 'Select CONSULTATION.', example: 'CONSULTATION' },
      { field: 'Name', guidance: 'Advisory topic or decision.', example: 'Choosing Between CS and Data Science MSc' },
      { field: 'Purpose', guidance: 'Academic roadmap, admissions, or career pivot.', example: '12-month prerequisite & portfolio plan' },
      { field: 'Duration / Level', guidance: 'Select 15 to 60 minutes.', example: '30 Minutes' },
      { field: 'Language', guidance: 'Choose consultation language.', example: 'English' },
      { field: 'Description', guidance: 'Share current background, constraints, and key questions.', example: 'Include trade-offs for part-time study and tuition.' },
    ],
    steps: [
      { step: 1, title: 'Sign In & Open Form', detail: 'Log in via email/password or Google and open the creation workflow.', uiCue: 'Click "Create New Program"' },
      { step: 2, title: 'Set Advisory Parameters', detail: 'Pick CONSULTATION, topic name, purpose, 15–60 min duration, language, and context.', uiCue: 'Submit form' },
      { step: 3, title: 'Wait for Generation', detail: 'Check the dashboard (up to 30 minutes) until your consultation room is ready.', uiCue: 'Click "Lecture"' },
      { step: 4, title: 'Execute Decision Plan', detail: 'Review structured recommendations, audio notes, and visuals in light or dark mode.', uiCue: 'Consultation Lectures' },
    ],
    demoWalkthrough: {
      scenarioTitle: 'Demo: Academic Path Decision',
      samplePayload: {
        programType: 'CONSULTATION',
        name: 'Postgraduate Specialization Strategy',
        level: '45 Minutes',
        language: 'English',
        purpose: 'Evaluate research vs. taught tracks',
        description: 'Compare workload, funding paths, and capstone outcomes.',
      },
      expectedOutcome:
        'Delivers a structured 45-minute lecture-style advisory breakdown with no completion certificate.',
    },
    troubleshooting: [
      { issue: 'Missing personalized trade-offs', fix: 'Add GPA, timeline, or budget constraints directly in Description.' },
      { issue: 'Need course-level testing', fix: 'Enroll in PROGRAM or COURSES for exams and certificates.' },
    ],
  },
];