'use client';
import React, { useState, useMemo } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import {
  AcademicCapIcon,
  SparklesIcon,
  MicrophoneIcon,
} from '@heroicons/react/24/outline';
import {
  ApiError,
  programApi,
  type AcademicLevel,
  type Program,
  type ProgramType,
} from '@/app/utils/programs/programApi';
import { useRouter } from 'next/navigation';

interface ProgramEnrollmentFormProps {
  userId: string;
  onCancel?: () => void;
  onCreated?: (createdProgram: Program) => void;
}

interface SelectOption {
  value: string;
  label: string;
}

interface TypeConfig {
  sectionTitle: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  purposeLabel: string;
  purposePlaceholder: string;
  levelOrDurationLabel: string;
  levelOptions: SelectOption[];
  defaultLevel: string;
  languageLabel: string;
  includeAfricanAccent?: boolean;
  bioLabel: string;
  bioPlaceholder: string;
  submitLabel: string;
  submittingLabel: string;
  engineBadgeTitle: string;
  engineBadgeDescription: string;
}

// const BASE_LANGUAGES: SelectOption[] = [
//   { value: 'English', label: 'English' },
//   { value: 'Spanish', label: 'Spanish' },
//   { value: 'French', label: 'French' },
//   { value: 'German', label: 'German' },
//   { value: 'Italian', label: 'Italian' },
//   { value: 'Portuguese', label: 'Portuguese' },
//   { value: 'Mandarin', label: 'Mandarin Chinese' },
//   { value: 'Japanese', label: 'Japanese' },
//   { value: 'Russian', label: 'Russian' },
//   { value: 'Arabic', label: 'Arabic' },
//   { value: 'Hindi', label: 'Hindi' },
//   { value: 'Turkish', label: 'Turkish' },
//   { value: 'Dutch', label: 'Dutch' },
//   { value: 'Polish', label: 'Polish' },
//   { value: 'Czech', label: 'Czech' },
//   { value: 'Swedish', label: 'Swedish' },
//   { value: 'Hungarian', label: 'Hungarian' },
//   { value: 'Hausa', label: 'Hausa' },
//   { value: 'Igbo', label: 'Igbo' },
//   { value: 'Yoruba', label: 'Yoruba' },
// ];

const BASE_LANGUAGES: SelectOption[] = [
  { value: 'Acehnese (Arab script)', label: 'Acehnese (Arab script)' },
  { value: 'Afrikaans', label: 'Afrikaans' },
  { value: 'Akan', label: 'Akan' },
  { value: 'Amharic', label: 'Amharic' },
  { value: 'Armenian', label: 'Armenian' },
  { value: 'Assamese', label: 'Assamese' },
  { value: 'Awadhi', label: 'Awadhi' },
  { value: 'Balinese', label: 'Balinese' },
  { value: 'Bangla', label: 'Bangla' },
  { value: 'Banjar (Arab script)', label: 'Banjar (Arab script)' },
  { value: 'Banjar (Latn script)', label: 'Banjar (Latn script)' },
  { value: 'Bashkir', label: 'Bashkir' },
  { value: 'Basque', label: 'Basque' },
  { value: 'Belarusian', label: 'Belarusian' },
  { value: 'Bemba', label: 'Bemba' },
  { value: 'Bhojpuri', label: 'Bhojpuri' },
  { value: 'Bosnian', label: 'Bosnian' },
  { value: 'Buginese', label: 'Buginese' },
  { value: 'Bulgarian', label: 'Bulgarian' },
  { value: 'Burmese', label: 'Burmese' },
  { value: 'Cantonese', label: 'Cantonese' },
  { value: 'Catalan', label: 'Catalan' },
  { value: 'Cebuano', label: 'Cebuano' },
  { value: 'Central Kurdish', label: 'Central Kurdish' },
  { value: 'Chhattisgarhi', label: 'Chhattisgarhi' },
  { value: 'Chinese (Hans script)', label: 'Chinese (Hans script)' },
  { value: 'Chinese (Hant script)', label: 'Chinese (Hant script)' },
  { value: 'Crimean Tatar', label: 'Crimean Tatar' },
  { value: 'Croatian', label: 'Croatian' },
  { value: 'Czech', label: 'Czech' },
  { value: 'Danish', label: 'Danish' },
  { value: 'Dutch', label: 'Dutch' },
  { value: 'Dyula', label: 'Dyula' },
  { value: 'Dzongkha', label: 'Dzongkha' },
  { value: 'Egyptian Arabic', label: 'Egyptian Arabic' },
  { value: 'English', label: 'English' },
  { value: 'English (African Accent)', label: 'English (African Accent)' },
  { value: 'Estonian', label: 'Estonian' },
  { value: 'Filipino', label: 'Filipino' },
  { value: 'Finnish', label: 'Finnish' },
  { value: 'French', label: 'French' },
  { value: 'Galician', label: 'Galician' },
  { value: 'Ganda', label: 'Ganda' },
  { value: 'Georgian', label: 'Georgian' },
  { value: 'German', label: 'German' },
  { value: 'Greek', label: 'Greek' },
  { value: 'Guarani', label: 'Guarani' },
  { value: 'Gujarati', label: 'Gujarati' },
  { value: 'Haitian Creole', label: 'Haitian Creole' },
  { value: 'Halh Mongolian', label: 'Halh Mongolian' },
  { value: 'Hausa', label: 'Hausa' },
  { value: 'Hebrew', label: 'Hebrew' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Hungarian', label: 'Hungarian' },
  { value: 'Icelandic', label: 'Icelandic' },
  { value: 'Igbo', label: 'Igbo' },
  { value: 'Iloko', label: 'Iloko' },
  { value: 'Indonesian', label: 'Indonesian' },
  { value: 'Iranian Persian', label: 'Iranian Persian' },
  { value: 'Italian', label: 'Italian' },
  { value: 'Japanese', label: 'Japanese' },
  { value: 'Javanese', label: 'Javanese' },
  { value: 'Kabyle', label: 'Kabyle' },
  { value: 'Kamba', label: 'Kamba' },
  { value: 'Kannada', label: 'Kannada' },
  { value: 'Kashmiri (Arab script)', label: 'Kashmiri (Arab script)' },
  { value: 'Kashmiri (Deva script)', label: 'Kashmiri (Deva script)' },
  { value: 'Kazakh', label: 'Kazakh' },
  { value: 'Khmer', label: 'Khmer' },
  { value: 'Kikuyu', label: 'Kikuyu' },
  { value: 'Kinyarwanda', label: 'Kinyarwanda' },
  { value: 'Kongo', label: 'Kongo' },
  { value: 'Korean', label: 'Korean' },
  { value: 'Kyrgyz', label: 'Kyrgyz' },
  { value: 'Lao', label: 'Lao' },
  { value: 'Latgalian', label: 'Latgalian' },
  { value: 'Lingala', label: 'Lingala' },
  { value: 'Lithuanian', label: 'Lithuanian' },
  { value: 'Luxembourgish', label: 'Luxembourgish' },
  { value: 'Macedonian', label: 'Macedonian' },
  { value: 'Magahi', label: 'Magahi' },
  { value: 'Maithili', label: 'Maithili' },
  { value: 'Malayalam', label: 'Malayalam' },
  { value: 'Maltese', label: 'Maltese' },
  { value: 'Manipuri', label: 'Manipuri' },
  { value: 'Marathi', label: 'Marathi' },
  { value: 'Minangkabau (Arab script)', label: 'Minangkabau (Arab script)' },
  { value: 'Minangkabau (Latn script)', label: 'Minangkabau (Latn script)' },
  { value: 'Mizo', label: 'Mizo' },
  { value: 'Nepali (individual language)', label: 'Nepali (individual language)' },
  { value: 'Nigerian Fulfulde', label: 'Nigerian Fulfulde' },
  { value: 'North Azerbaijani', label: 'North Azerbaijani' },
  { value: 'Northern Sotho', label: 'Northern Sotho' },
  { value: 'Northern Uzbek', label: 'Northern Uzbek' },
  { value: 'Norwegian Bokmål', label: 'Norwegian Bokmål' },
  { value: 'Norwegian Nynorsk', label: 'Norwegian Nynorsk' },
  { value: 'Nyanja', label: 'Nyanja' },
  { value: 'Occitan', label: 'Occitan' },
  { value: 'Odia (individual language)', label: 'Odia (individual language)' },
  { value: 'Pangasinan', label: 'Pangasinan' },
  { value: 'Persian (Afghanistan)', label: 'Persian (Afghanistan)' },
  { value: 'Polish', label: 'Polish' },
  { value: 'Portuguese', label: 'Portuguese' },
  { value: 'Punjabi', label: 'Punjabi' },
  { value: 'Romanian', label: 'Romanian' },
  { value: 'Russian', label: 'Russian' },
  { value: 'Santali', label: 'Santali' },
  { value: 'Serbian', label: 'Serbian' },
  { value: 'Sindhi', label: 'Sindhi' },
  { value: 'Sinhala', label: 'Sinhala' },
  { value: 'Slovak', label: 'Slovak' },
  { value: 'Slovenian', label: 'Slovenian' },
  { value: 'Somali', label: 'Somali' },
  { value: 'South Azerbaijani', label: 'South Azerbaijani' },
  { value: 'Southern Pashto', label: 'Southern Pashto' },
  { value: 'Southern Sotho', label: 'Southern Sotho' },
  { value: 'Spanish', label: 'Spanish' },
  { value: 'Standard Arabic (Arab script)', label: 'Standard Arabic (Arab script)' },
  { value: 'Standard Arabic (Latn script)', label: 'Standard Arabic (Latn script)' },
  { value: 'Standard Latvian', label: 'Standard Latvian' },
  { value: 'Standard Malay', label: 'Standard Malay' },
  { value: 'Swahili (individual language)', label: 'Swahili (individual language)' },
  { value: 'Swati', label: 'Swati' },
  { value: 'Swedish', label: 'Swedish' },
  { value: 'Tajik', label: 'Tajik' },
  { value: 'Tamil', label: 'Tamil' },
  { value: 'Telugu', label: 'Telugu' },
  { value: 'Thai', label: 'Thai' },
  { value: 'Tigrinya', label: 'Tigrinya' },
  { value: 'Tosk Albanian', label: 'Tosk Albanian' },
  { value: 'Turkish', label: 'Turkish' },
  { value: 'Uyghur', label: 'Uyghur' },
  { value: 'Vietnamese', label: 'Vietnamese' },
  { value: 'Yoruba', label: 'Yoruba' },
];

// const COURSE_RESEARCH_LANGUAGES: SelectOption[] = [
//   { value: 'English', label: 'English' },
//   { value: 'Spanish', label: 'Spanish' },
//   { value: 'French', label: 'French' },
//   { value: 'German', label: 'German' },
//   { value: 'Italian', label: 'Italian' },
//   { value: 'Portuguese', label: 'Portuguese' },
//   { value: 'Mandarin', label: 'Mandarin Chinese' },
//   { value: 'Japanese', label: 'Japanese' },
//   { value: 'Russian', label: 'Russian' },
//   { value: 'Arabic', label: 'Arabic' },
//   { value: 'Hindi', label: 'Hindi' },
//   { value: 'Turkish', label: 'Turkish' },
//   { value: 'Dutch', label: 'Dutch' },
//   { value: 'Polish', label: 'Polish' },
//   { value: 'Czech', label: 'Czech' },
//   { value: 'Swedish', label: 'Swedish' },
//   { value: 'Hungarian', label: 'Hungarian' },
//   { value: 'English (African Accent)', label: 'English (African Accent)' },
//   { value: 'Hausa', label: 'Hausa' },
//   { value: 'Igbo', label: 'Igbo' },
//   { value: 'Yoruba', label: 'Yoruba' },
// ];

const COURSE_RESEARCH_LANGUAGES: SelectOption[] = [
  { value: 'Acehnese (Arab script)', label: 'Acehnese (Arab script)' },
  { value: 'Afrikaans', label: 'Afrikaans' },
  { value: 'Akan', label: 'Akan' },
  { value: 'Amharic', label: 'Amharic' },
  { value: 'Armenian', label: 'Armenian' },
  { value: 'Assamese', label: 'Assamese' },
  { value: 'Awadhi', label: 'Awadhi' },
  { value: 'Balinese', label: 'Balinese' },
  { value: 'Bangla', label: 'Bangla' },
  { value: 'Banjar (Arab script)', label: 'Banjar (Arab script)' },
  { value: 'Banjar (Latn script)', label: 'Banjar (Latn script)' },
  { value: 'Bashkir', label: 'Bashkir' },
  { value: 'Basque', label: 'Basque' },
  { value: 'Belarusian', label: 'Belarusian' },
  { value: 'Bemba', label: 'Bemba' },
  { value: 'Bhojpuri', label: 'Bhojpuri' },
  { value: 'Bosnian', label: 'Bosnian' },
  { value: 'Buginese', label: 'Buginese' },
  { value: 'Bulgarian', label: 'Bulgarian' },
  { value: 'Burmese', label: 'Burmese' },
  { value: 'Cantonese', label: 'Cantonese' },
  { value: 'Catalan', label: 'Catalan' },
  { value: 'Cebuano', label: 'Cebuano' },
  { value: 'Central Kurdish', label: 'Central Kurdish' },
  { value: 'Chhattisgarhi', label: 'Chhattisgarhi' },
  { value: 'Chinese (Hans script)', label: 'Chinese (Hans script)' },
  { value: 'Chinese (Hant script)', label: 'Chinese (Hant script)' },
  { value: 'Crimean Tatar', label: 'Crimean Tatar' },
  { value: 'Croatian', label: 'Croatian' },
  { value: 'Czech', label: 'Czech' },
  { value: 'Danish', label: 'Danish' },
  { value: 'Dutch', label: 'Dutch' },
  { value: 'Dyula', label: 'Dyula' },
  { value: 'Dzongkha', label: 'Dzongkha' },
  { value: 'Egyptian Arabic', label: 'Egyptian Arabic' },
  { value: 'English', label: 'English' },
  { value: 'English (African Accent)', label: 'English (African Accent)' },
  { value: 'Estonian', label: 'Estonian' },
  { value: 'Filipino', label: 'Filipino' },
  { value: 'Finnish', label: 'Finnish' },
  { value: 'French', label: 'French' },
  { value: 'Galician', label: 'Galician' },
  { value: 'Ganda', label: 'Ganda' },
  { value: 'Georgian', label: 'Georgian' },
  { value: 'German', label: 'German' },
  { value: 'Greek', label: 'Greek' },
  { value: 'Guarani', label: 'Guarani' },
  { value: 'Gujarati', label: 'Gujarati' },
  { value: 'Haitian Creole', label: 'Haitian Creole' },
  { value: 'Halh Mongolian', label: 'Halh Mongolian' },
  { value: 'Hausa', label: 'Hausa' },
  { value: 'Hebrew', label: 'Hebrew' },
  { value: 'Hindi', label: 'Hindi' },
  { value: 'Hungarian', label: 'Hungarian' },
  { value: 'Icelandic', label: 'Icelandic' },
  { value: 'Igbo', label: 'Igbo' },
  { value: 'Iloko', label: 'Iloko' },
  { value: 'Indonesian', label: 'Indonesian' },
  { value: 'Iranian Persian', label: 'Iranian Persian' },
  { value: 'Italian', label: 'Italian' },
  { value: 'Japanese', label: 'Japanese' },
  { value: 'Javanese', label: 'Javanese' },
  { value: 'Kabyle', label: 'Kabyle' },
  { value: 'Kamba', label: 'Kamba' },
  { value: 'Kannada', label: 'Kannada' },
  { value: 'Kashmiri (Arab script)', label: 'Kashmiri (Arab script)' },
  { value: 'Kashmiri (Deva script)', label: 'Kashmiri (Deva script)' },
  { value: 'Kazakh', label: 'Kazakh' },
  { value: 'Khmer', label: 'Khmer' },
  { value: 'Kikuyu', label: 'Kikuyu' },
  { value: 'Kinyarwanda', label: 'Kinyarwanda' },
  { value: 'Kongo', label: 'Kongo' },
  { value: 'Korean', label: 'Korean' },
  { value: 'Kyrgyz', label: 'Kyrgyz' },
  { value: 'Lao', label: 'Lao' },
  { value: 'Latgalian', label: 'Latgalian' },
  { value: 'Lingala', label: 'Lingala' },
  { value: 'Lithuanian', label: 'Lithuanian' },
  { value: 'Luxembourgish', label: 'Luxembourgish' },
  { value: 'Macedonian', label: 'Macedonian' },
  { value: 'Magahi', label: 'Magahi' },
  { value: 'Maithili', label: 'Maithili' },
  { value: 'Malayalam', label: 'Malayalam' },
  { value: 'Maltese', label: 'Maltese' },
  { value: 'Manipuri', label: 'Manipuri' },
  { value: 'Marathi', label: 'Marathi' },
  { value: 'Minangkabau (Arab script)', label: 'Minangkabau (Arab script)' },
  { value: 'Minangkabau (Latn script)', label: 'Minangkabau (Latn script)' },
  { value: 'Mizo', label: 'Mizo' },
  { value: 'Nepali (individual language)', label: 'Nepali (individual language)' },
  { value: 'Nigerian Fulfulde', label: 'Nigerian Fulfulde' },
  { value: 'North Azerbaijani', label: 'North Azerbaijani' },
  { value: 'Northern Sotho', label: 'Northern Sotho' },
  { value: 'Northern Uzbek', label: 'Northern Uzbek' },
  { value: 'Norwegian Bokmål', label: 'Norwegian Bokmål' },
  { value: 'Norwegian Nynorsk', label: 'Norwegian Nynorsk' },
  { value: 'Nyanja', label: 'Nyanja' },
  { value: 'Occitan', label: 'Occitan' },
  { value: 'Odia (individual language)', label: 'Odia (individual language)' },
  { value: 'Pangasinan', label: 'Pangasinan' },
  { value: 'Persian (Afghanistan)', label: 'Persian (Afghanistan)' },
  { value: 'Polish', label: 'Polish' },
  { value: 'Portuguese', label: 'Portuguese' },
  { value: 'Punjabi', label: 'Punjabi' },
  { value: 'Romanian', label: 'Romanian' },
  { value: 'Russian', label: 'Russian' },
  { value: 'Santali', label: 'Santali' },
  { value: 'Serbian', label: 'Serbian' },
  { value: 'Sindhi', label: 'Sindhi' },
  { value: 'Sinhala', label: 'Sinhala' },
  { value: 'Slovak', label: 'Slovak' },
  { value: 'Slovenian', label: 'Slovenian' },
  { value: 'Somali', label: 'Somali' },
  { value: 'South Azerbaijani', label: 'South Azerbaijani' },
  { value: 'Southern Pashto', label: 'Southern Pashto' },
  { value: 'Southern Sotho', label: 'Southern Sotho' },
  { value: 'Spanish', label: 'Spanish' },
  { value: 'Standard Arabic (Arab script)', label: 'Standard Arabic (Arab script)' },
  { value: 'Standard Arabic (Latn script)', label: 'Standard Arabic (Latn script)' },
  { value: 'Standard Latvian', label: 'Standard Latvian' },
  { value: 'Standard Malay', label: 'Standard Malay' },
  { value: 'Swahili (individual language)', label: 'Swahili (individual language)' },
  { value: 'Swati', label: 'Swati' },
  { value: 'Swedish', label: 'Swedish' },
  { value: 'Tajik', label: 'Tajik' },
  { value: 'Tamil', label: 'Tamil' },
  { value: 'Telugu', label: 'Telugu' },
  { value: 'Thai', label: 'Thai' },
  { value: 'Tigrinya', label: 'Tigrinya' },
  { value: 'Tosk Albanian', label: 'Tosk Albanian' },
  { value: 'Turkish', label: 'Turkish' },
  { value: 'Uyghur', label: 'Uyghur' },
  { value: 'Vietnamese', label: 'Vietnamese' },
  { value: 'Yoruba', label: 'Yoruba' },
];

const TYPE_CONFIGS: Record<ProgramType, TypeConfig> = {
  PROGRAM: {
    sectionTitle: 'PROGRAM CURRICULUM CONFIGURATION',
    subjectLabel: 'Field of Study / Subjects (only one)*',
    subjectPlaceholder: 'e.g. Mathematics',
    purposeLabel: 'Write a short study purpose*',
    purposePlaceholder:
      'e.g. Build complete foundational-to-advanced mastery for university exams and research',
    levelOrDurationLabel: 'Choose Mastery Level',
    defaultLevel: 'DEGREE',
    levelOptions: [
      { value: 'K-12', label: 'Grade 1 to 12 Level' },
      { value: 'DEGREE', label: 'Under Graduate Level' },
      { value: 'MASTERS', label: 'Post Graduate Level (Masters)' },
      { value: 'PHD', label: 'Professional Level (PHD)' },
    ],
    languageLabel: 'Choose Lecture Language',
    bioLabel: 'Career & Academic Bio Statement',
    bioPlaceholder:
      'Describe your academic background, current study stage, and long-term scholarly or career goals...',
    submitLabel: 'Configure & Enroll Program',
    submittingLabel: 'Enrolling & Generating Curriculum...',
    engineBadgeTitle: 'AI Faculty Of Programs Diagnosis',
    engineBadgeDescription:
      'Structured AI breakdown of semesters, prerequisites, and formal syllabus coverage.',
  },
  COURSES: {
    sectionTitle: 'COURSE CURRICULUM CONFIGURATION',
    subjectLabel: 'Professional Course You Want Learn (only one)*',
    subjectPlaceholder:
      'e.g Data Structure And Algorithms Mastery',
    purposeLabel: 'Write a short study purpose *',
    purposePlaceholder:
      'e.g. Transition into a production engineering role and ship real-world projects',
    levelOrDurationLabel: 'Choose Mastery Level',
    defaultLevel: 'BEGINNER',
    levelOptions: [
      { value: 'BEGINNER', label: 'Beginner Level' },
      { value: 'INTERMEDIATE', label: 'Intermediate Level' },
      { value: 'ADVANCED', label: 'Advance Level' },
    ],
    languageLabel: 'Choose Lecture Language',
    includeAfricanAccent: true,
    bioLabel: 'Career & Academic Bio Statement',
    bioPlaceholder:
      'Share your current technical stack, hands-on experience, and target career milestones...',
    submitLabel: 'Configure & Enroll Course',
    submittingLabel: 'Building Course Modules...',
    engineBadgeTitle: 'AI Applied Skills & Lab Architecture',
    engineBadgeDescription:
      'Hands-on milestones, applied problem sets, and production-grade project progression.',
  },
  RESEARCH: {
    sectionTitle: 'ACADEMIC REASERCH & CONFIGURATION',
    subjectLabel: 'Field You Want Research About *',
    subjectPlaceholder:
      'e.g. Renewable Energy Markets',
    purposeLabel: 'Write a short study purpose *',
    purposePlaceholder:
      'e.g. Synthesize credible literature, evaluate evidence, and answer a core research question',
    levelOrDurationLabel: 'Choose A Professional Level',
    defaultLevel: 'ACADEMIC',
    levelOptions: [
      { value: 'WORKING', label: 'Working Professional Level' },
      { value: 'BUSINESS', label: 'Business Professional Level' },
      { value: 'ACADEMIC', label: 'Academic Professional Level' },
    ],
    languageLabel: 'Choose Lecture Language',
    includeAfricanAccent: true,
    bioLabel: 'Write Your All Research Context Here',
    bioPlaceholder:
      'Provide your research scope, key questions, target domain/region, sources, and analytical objectives...',
    submitLabel: 'Initialize Research Track',
    submittingLabel: 'Structuring Research Plan...',
    engineBadgeTitle: 'AI Research & Evidence Synthesis Engine',
    engineBadgeDescription:
      'Structured inquiry across methodology, credible sources, and analytical findings.',
  },
  LIBRARY: {
    sectionTitle: 'LIBRARY BOOK STUDY CONFIGURATION',
    subjectLabel: 'Book Name or Title (Public Book)*',
    subjectPlaceholder:
      'Book Name Here',
    purposeLabel: 'Write a short study purpose *',
    purposePlaceholder:
      'e.g. Master core chapters with chapter exams or cross-reference arguments and sources',
    levelOrDurationLabel: 'Choose Study Approach',
    defaultLevel: 'LEARNING',
    levelOptions: [
      { value: 'LEARNING', label: 'Structured Learning & Mastery' },
      { value: 'RESEARCH', label: 'Comparative & Source Research' },
    ],
    languageLabel: 'Choose Lecture Language',
    bioLabel: 'Reading & Reference Context',
    bioPlaceholder:
      'Specify book edition/author, focus chapters, or comparative references you want emphasized...',
    submitLabel: 'Create Book Study Track',
    submittingLabel: 'Organizing Chapters & Semesters...',
    engineBadgeTitle: 'AI Book & Source Curriculum Engine',
    engineBadgeDescription:
      'Chapter-by-chapter study pacing, source cross-referencing, and mastery assessments.',
  },
  CONSULTATION: {
    sectionTitle: 'CONSULTATION CURRICULUM CONFIGURATION',
    subjectLabel: 'Consultation Key Subject*',
    subjectPlaceholder:
      'e.g. Career Transition Strategy',
    purposeLabel: 'Write a short purpose*',
    purposePlaceholder:
      'e.g. Get clear, structured answers to specific technical or academic questions',
    levelOrDurationLabel: 'Choose Duration Minuetes',
    defaultLevel: '30',
    levelOptions: [
      { value: '15', label: '15 Minuetes' },
      { value: '30', label: '30 Minuetes' },
      { value: '45', label: '45 Minuetes' },
      { value: '60', label: '60 Minuetes' },
    ],
    languageLabel: 'Choose Language',
    bioLabel: 'Consultation Goals & Focus',
    bioPlaceholder:
      'Outline your specific questions, current blockers, background context, and desired outcomes...',
    submitLabel: 'Start Consultation Session',
    submittingLabel: 'Preparing Consultation Brief...',
    engineBadgeTitle: 'AI Advisory & Diagnostic Engine',
    engineBadgeDescription:
      'Focused, structured guidance tailored directly to your questions and goals.',
  },
};

export const ProgramEnrollmentForm: React.FC<ProgramEnrollmentFormProps> = ({
  userId,
  onCancel,
  onCreated,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const router = useRouter();

  const [programType, setProgramType] = useState<ProgramType>('PROGRAM');
  const [fieldOfStudy, setFieldOfStudy] = useState<string>('');
  const [purpose, setPurpose] = useState<string>('');
  const [levelOrDuration, setLevelOrDuration] = useState<string>(
    TYPE_CONFIGS.PROGRAM.defaultLevel
  );
  const [language, setLanguage] = useState<string>('English');
  const [careerBio, setCareerBio] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeConfig = useMemo(() => TYPE_CONFIGS[programType], [programType]);

  const languageOptions = useMemo(() => {
    if (activeConfig.includeAfricanAccent) {
      return COURSE_RESEARCH_LANGUAGES;
    }
    return BASE_LANGUAGES;
  }, [activeConfig]);

  const handleTypeChange = (nextType: ProgramType) => {
    setProgramType(nextType);
    const nextCfg = TYPE_CONFIGS[nextType];
    setLevelOrDuration(nextCfg.defaultLevel);

    if (!nextCfg.includeAfricanAccent && language === 'English (African Accent)') {
      setLanguage('English');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!userId) {
      setErrorMsg('User session not found. Please sign in again.');
      return;
    }

    if (
      !language.trim() ||
      !careerBio.trim() ||
      !fieldOfStudy.trim() ||
      !purpose.trim()
    ) {
      setErrorMsg('Please fill in all mandatory curriculum requirements.');
      return;
    }

    const isConsultation = programType === 'CONSULTATION';
    const resolvedLevel: AcademicLevel = isConsultation
      ? 'WORKING'
      : (levelOrDuration as AcademicLevel);
    const resolvedDuration = isConsultation
      ? `${levelOrDuration} minutes`
      : undefined;

    setIsSubmitting(true);
    try {
      const response = await programApi.create(userId, {
        programType,
        fieldOfStudy: fieldOfStudy.trim(),
        purpose: purpose.trim(),
        level: resolvedLevel,
        language: language.trim(),
        careerBio: careerBio.trim(),
        ...(resolvedDuration ? { duration: resolvedDuration } : {}),
      });

      setFieldOfStudy('');
      setPurpose('');
      setLevelOrDuration(TYPE_CONFIGS[programType].defaultLevel);
      setCareerBio('');

      if (onCreated && response.data) {
        onCreated(response.data);
      }
    } catch (err) {
      const apiErr = err as ApiError | undefined;
      const redirectUrl = apiErr?.redirectUrl;

      if (apiErr?.status === 402 || redirectUrl) {
        const target = '/dashboard/pricing'; // https://www.infobeatlive.com redirectUrl || 

        setErrorMsg(
          apiErr?.message || 'Upgrade required. Redirecting to pricing...'
        );

        try {
          const parsed = new URL(target, window.location.origin);
          if (parsed.origin === window.location.origin) {
            router.push(`${parsed.pathname}${parsed.search}`);
          } else {
            window.location.assign(parsed.toString());
          }
        } catch {
          router.push('/dashboard/pricing');
        }
        return;
      }

      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to enroll in program.'
      );
    } finally {
      setIsSubmitting(false);
    }
    // } catch (err) {
    //   setErrorMsg(
    //     err instanceof Error ? err.message : 'Failed to enroll in program.'
    //   );
    // } finally {
    //   setIsSubmitting(false);
    // }
  };

  const inputClass = `w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
    isDark
      ? 'bg-zinc-950 border-zinc-700 text-zinc-100'
      : 'bg-zinc-50 border-zinc-300 text-zinc-900'
  }`;

  const labelClass = `text-xs font-semibold ${
    isDark ? 'text-zinc-400' : 'text-zinc-600'
  } mb-1 block`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-7xl mx-auto">
      {/* SECTION 1: PROGRAM TYPE & CURRICULUM CONFIGURATION */}
      <div
        className={`p-6 rounded-2xl border space-y-6 ${
          isDark
            ? 'bg-zinc-900/60 border-zinc-700'
            : 'bg-white border-zinc-300 shadow-md'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
            <AcademicCapIcon className="w-6 h-6" /> {activeConfig.sectionTitle}
          </h3>

          {/* TOP TYPE SELECTOR */}
          <div className="w-full sm:w-64">
            <label htmlFor="program-type-select" className={labelClass}>
              Select Track Type*
            </label>
            <select
              id="program-type-select"
              value={programType}
              disabled={isSubmitting}
              onChange={(e) => handleTypeChange(e.target.value as ProgramType)}
              className={inputClass}
            >
              <option value="PROGRAM">PROGRAM</option>
              <option value="COURSES">COURSES</option>
              <option value="RESEARCH">RESEARCH</option>
              <option value="LIBRARY">LIBRARY</option>
              <option value="CONSULTATION">CONSULTATION</option>
            </select>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div>
            <label className={labelClass}>{activeConfig.subjectLabel}</label>
            <input
              type="text"
              required
              disabled={isSubmitting}
              placeholder={activeConfig.subjectPlaceholder}
              value={fieldOfStudy}
              onChange={(e) => setFieldOfStudy(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{activeConfig.purposeLabel}</label>
            <input
              type="text"
              required
              disabled={isSubmitting}
              placeholder={activeConfig.purposePlaceholder}
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              {activeConfig.levelOrDurationLabel}
            </label>
            <select
              value={levelOrDuration}
              disabled={isSubmitting}
              onChange={(e) => setLevelOrDuration(e.target.value)}
              className={inputClass}
            >
              {activeConfig.levelOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>{activeConfig.languageLabel}</label>
            <select
              value={language}
              disabled={isSubmitting}
              onChange={(e) => setLanguage(e.target.value)}
              className={inputClass}
            >
              {languageOptions.map((lang) => (
                <option key={lang.label} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>
            {activeConfig.bioLabel} {careerBio.length}/2000 *
          </label>
          <textarea
            rows={3}
            maxLength={2000}
            disabled={isSubmitting}
            placeholder={activeConfig.bioPlaceholder}
            value={careerBio}
            required
            onChange={(e) => setCareerBio(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
              isDark
                ? 'bg-zinc-950 border-zinc-700 text-zinc-100'
                : 'bg-zinc-50 border-zinc-300 text-zinc-900'
            }`}
          />
        </div>
      </div>

      {/* FORM ACTION BUTTONS */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div
            className={`w-full sm:w-auto p-4 rounded-xl border flex items-center gap-3 ${
              isDark
                ? 'bg-zinc-900/40 border-zinc-700'
                : 'bg-zinc-100 border-zinc-300'
            }`}
          >
            <div className="p-2.5 rounded-lg bg-zinc-800 text-emerald-400">
              <MicrophoneIcon className="w-5 h-5" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-bold ${
                    isDark ? 'text-zinc-200' : 'text-zinc-800'
                  }`}
                >
                  {activeConfig.engineBadgeTitle}
                </span>
                <span className="text-[9px] uppercase font-bold text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700">
                  Advance Engine
                </span>
              </div>

              <p
                className={`text-[11px] ${
                  isDark ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {activeConfig.engineBadgeDescription}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
          {onCancel && (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onCancel}
              className={`px-20 py-3 rounded-xl text-xs font-bold transition-all ${
                isDark
                  ? 'bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300'
                  : 'bg-zinc-200 border border-zinc-400 hover:bg-zinc-300 text-zinc-700'
              }`}
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="px-8 py-3.5 rounded-xl bg-emerald-500 
            hover:bg-emerald-400 disabled:opacity-60 text-zinc-950 font-extrabold text-xs flex items-center 
            gap-2 shadow-lg shadow-emerald-500/20 transition-all"
          >
            <SparklesIcon className="w-4 h-4" />
            <span>
              {isSubmitting ? activeConfig.submittingLabel : activeConfig.submitLabel}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
};
