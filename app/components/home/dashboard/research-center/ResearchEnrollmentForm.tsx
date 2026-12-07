'use client';
import React, { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { AcademicCapIcon, SparklesIcon, MicrophoneIcon } from '@heroicons/react/24/outline';
import { EnrollmentFormData } from './academyService';

interface ResearchEnrollmentFormProps {
  onCancel?: () => void;
}

export const ResearchEnrollmentForm: React.FC<ResearchEnrollmentFormProps> = ({
  onCancel
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [fieldOfStudy, setFieldOfStudy] = useState<string>('');
  const [purpose, setPurpose] = useState<string>('');
  const [level, setLevel] = useState<string>('WORKING');
  const [careerBio, setCareerBio] = useState<string>('');
  const [language, setLanguage] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldOfStudy) {
      alert('Please fill in all mandatory curriculum requirements.');
      return;
    }

    const formData: EnrollmentFormData = {
      programType: 'RESEARCH',
      fieldOfStudy: fieldOfStudy,
      purpose,
      level,
      language,
      careerBio
    };
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-7xl mx-auto">
    
      {/* SECTION 1: COUNTRY & INSTITUTION SELECTION */}
      <div className={`p-6 rounded-2xl border space-y-6 ${isDark ? 'bg-zinc-900/60 border-zinc-700' 
        : 'bg-white border-zinc-300 shadow-md'}`}>
        <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
          <AcademicCapIcon className="w-6 h-6" /> Academic Reaserch & Configuration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">

            <div>
              <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'} mb-1 block`}>
               Field You Want Research About *</label>
              <input
                type="text"
                required
                placeholder="e.g. Market Research About ( My Company )"
                value={fieldOfStudy}
                onChange={(e) => setFieldOfStudy(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                  isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                }`}
              />
            </div>

             <div>
            <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'} mb-1 block`}>
              Write a short study purpose *</label>
            <input
              type="text"
              required
              placeholder="e.g. I want become professional market researcher"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className={`w-full px-4 cursor-allowed py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
              }`}
            />
          </div>


          <div>
            <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
              : 'text-zinc-600'} mb-1 block`}>Choose A Professional Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as any)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none ${
                isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'  }` }>

              <option value="WORKING">Working Professional Level</option>
              <option value="BUSINESS">Business Professional Level</option>
              <option value="ACADEMIC">Academic Professional Level</option>

            </select>
          </div>
          
          <div>
            <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
              : 'text-zinc-600'} mb-1 block`}>Choose Lecture Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as any)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none ${
                isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'  }` }>

                <option value="English">English </option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
                <option value="German">German</option>
                <option value="Italian">Italian</option>
                <option value="Portuguese">Portuguese</option>
                <option value="Mandarin Chinese">Mandarin Chinese</option>
                <option value="Japanese">Japanese</option>
                <option value="Russian">Russian</option>

                <option value="Arabic">Arabic</option>
                <option value="Hindi">Hindi</option>
                <option value="Turkish">Turkish</option>
                <option value="Dutch">Dutch</option>
                <option value="Polish">Polish</option>
                <option value="Czech">Czech</option>

                <option value="Swedish">Swedish</option>
                <option value="Hungarian">Hungarian</option>
                <option value="English Nigerian">English (African Accent)</option>
                <option value="Hausa">Hausa</option>
                <option value="Igbo">Igbo</option>
                <option value="Yoruba">Yoruba</option>

            </select>
          </div>

        </div>


          <div>
          <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'} 
          mb-1 block`}>Write Your All Research Context Here {careerBio.length}/2000 *</label>
          <textarea
            rows={3}
            maxLength={2000}
            placeholder="Briefly describe your research terms and all detials here..."
            value={careerBio}
            required
            onChange={(e) => setCareerBio(e.target.value)}
            className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none ${
              isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
            }`}
          />
        </div>

      </div>

      {/* FORM ACTION BUTTONS */}
      <div className="flex flex-wrap justify-between items-center gap-4 ">

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 ">

        <div className={`w-full sm:w-auto p-4 rounded-xl border flex items-center gap-3 ${
        isDark ? 'bg-zinc-900/40 border-zinc-700' : 'bg-zinc-100 border-zinc-300' }`}>
        <div className="p-2.5 rounded-lg bg-zinc-800 text-emerald-400"> <MicrophoneIcon className="w-5 h-5" /> </div>

        <div> <div className="flex items-center gap-2">
        <span className={`text-xs font-bold ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>InfoBeatLive Research Center</span>
        <span className="text-[9px] uppercase font-bold text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-800 border border-zinc-700">
        Advance Engine </span></div>

        <p className={`text-[11px] ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
        Structured AI breakdown of prerequisites and steps structure.</p>
        </div></div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-4 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className={`px-20 py-3  rounded-xl text-xs font-bold transition-all ${
              isDark ? 'bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-300' : 'bg-zinc-200 border border-zinc-400 hover:bg-zinc-300 text-zinc-700'
            }`}
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          className="px-8 py-3.5 rounded-xl bg-emerald-500 
          hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs flex items-center 
          gap-2 shadow-lg shadow-emerald-500/20 transition-all"
        >
          <SparklesIcon className="w-4 h-4" />
          <span>Configure & Enroll Research</span>
        </button>
      </div>
    </div>
    </form>
  );
};