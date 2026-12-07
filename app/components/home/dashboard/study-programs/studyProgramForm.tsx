// @/app/dashboard/study-programs/page.tsx
'use client';
import React, { useState } from 'react';
import { useTheme } from '@/app/context/ThemeContext';
import { AcademicCapIcon, MicrophoneIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

interface StudyFormState {
  programType: string;
  fieldOfStudy: string;
  purpose: string;
  level: string;
  duration: string;
  language: string;
  description: string;
}

export default function StudyProgramsForm() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState<StudyFormState>({
    programType: 'CONSULTATION',
    fieldOfStudy: '',
    purpose: '',
    level: 'ADVANCED',
    duration: '',
    language: 'English',
    description: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 1500);
  };

  return (
        <div className="max-w-7xl mx-auto mt-6 space-y-2  sm:space-y-6">

          {/* MAIN FORM CONTAINER */}
          <form onSubmit={handleSubmit} className="space-y-8">


                  {/* SECTION 1: COUNTRY & INSTITUTION SELECTION */}
                  <div className={`p-6 rounded-2xl border space-y-6 ${isDark ? 'bg-zinc-900/60 border-zinc-700' 
                    : 'bg-white border-zinc-300 shadow-md'}`}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                      <AcademicCapIcon  className="w-6 h-6" /> Consultation Curriculum Configuration
                    </h3>
            
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                        <div>
                          <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
                            : 'text-zinc-600'} mb-1 block`}>
                            Consultation Key Subject*</label>
                          <input
                            type="text"
                            required
                            placeholder="Key Subject"
                            value={formData.fieldOfStudy}
                            onChange={(e) => setFormData((prev) => ({ ...prev, fieldOfStudy: e.target.value }))}
                            className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                              isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                            }`}
                          />
                        </div>
            
            
                        <div>
                          <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
                            : 'text-zinc-600'} mb-1 block`}>
                            Write a short purpose*</label>
                          <input
                            type="text"
                            required
                            placeholder="Key purpose here"
                            value={formData.purpose}
                            onChange={(e) => setFormData((prev) => ({ ...prev, purpose: e.target.value }))}
                            className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none 
                            focus:ring-2 focus:ring-emerald-500/50 ${
                            isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' 
                            : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                            }`}
                          />
                        </div>
            
            
                      <div>
                        <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
                          : 'text-zinc-600'} mb-1 block`}>Choose Duration Minuetes</label>
                        <select
                          value={formData.duration}
                          onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                          className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none ${
                          isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' 
                          : 'bg-zinc-50 border-zinc-300 text-zinc-900'  }` }>
            
                            <option value="15">15 Minuetes</option>
                            <option value="30">30 Minuetes</option>
                            <option value="45">45 Minuetes</option>
                            <option value="60">60 Minuetes</option>
            
                        </select>
                      </div>
                     
                      <div>
                        <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
                          : 'text-zinc-600'} mb-1 block`}>Choose Language</label>
                        <select
                         value={formData.language}
                         onChange={(e) => setFormData((prev) => ({ ...prev, languages: e.target.value as any }))}
                          className={`w-full px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none ${
                            isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' 
                            : 'bg-zinc-50 border-zinc-300 text-zinc-900'  }` }>
            
                            <option value="English">English </option>
                            <option value="Spanish">Spanish</option>
                            <option value="French">French</option>
                            <option value="German">German</option>
                            <option value="Italian">Italian</option>
                            <option value="Portuguese">Portuguese</option>
                            <option value="Mandarin">Mandarin Chinese</option>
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
                            <option value="Hausa">Hausa</option>
                            <option value="Igbo">Igbo</option>
                            <option value="Yoruba">Yoruba</option>
            
                        </select>
                      </div>
            
                    </div>
            
                      <div>
                      <label className={`text-xs font-semibold ${isDark ? 'text-zinc-400' 
                        : 'text-zinc-600'} mb-1 block`}>Consultation Goals & Focus {formData.description.length}/2000 *</label>
                      <textarea
                        rows={3}
                        maxLength={2000}
                        placeholder="Briefly describe your key objectives, or target skill focus..."
                        required
                        value={formData.description}
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        className={`w-full px-4 py-3 rounded-xl border text-xs font-medium focus:outline-none ${
                          isDark ? 'bg-zinc-950 border-zinc-700 text-zinc-100' : 'bg-zinc-50 border-zinc-300 text-zinc-900'
                        }`}
                      />
                    </div>
            
            </div>

            {/* CALL TO ACTION & VOICE PLACEHOLDER */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 ">
              {/* FUTURE VOICE FEATURE PLACEHOLDER */}
              <div
                className={`w-full sm:w-auto p-4 rounded-xl border flex items-center gap-3 ${
                  isDark ? 'bg-zinc-900/40 border-zinc-700' : 'bg-zinc-100 border-zinc-300'
                }`}
              >
                <div className="p-2.5 rounded-lg bg-zinc-800 text-emerald-400">
                  <MicrophoneIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold ${isDark ? 'text-zinc-200' 
                    : 'text-zinc-800'}`}>AI Faculty Of Consultations</span>
                    <span className="text-[9px] uppercase font-bold text-zinc-400 px-1.5 py-0.5 
                      rounded bg-zinc-800 border border-zinc-700">
                      Advance Engine
                    </span>
                  </div>
                  <p className={`text-[11px] ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    30-minute breakdown of prerequisites and syllabus structure.
                  </p>
                </div>
              </div>

              {/* PRIMARY GENERATE BUTTON */}
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  !formData.fieldOfStudy || !formData.language || !formData.description }
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 
                  disabled:opacity-50 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 
                  shadow-lg shadow-emerald-500/20 transition-all duration-200 shrink-0">
                  {isSubmitting ? (
                  <span>Initializing AI Faculty...</span>
                  ) : (
                  <>
                    <span>Explain My Academic Path</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

        </div>
  );
}
 