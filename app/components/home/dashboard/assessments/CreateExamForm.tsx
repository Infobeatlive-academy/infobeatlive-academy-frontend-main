
'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ArrowRight, Award, BrainCircuit, CheckCircle2, ChevronRight, Globe, GraduationCap, Layers, Loader2, MapPin, Sparkles, Target } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';
import { useCreateExamForm } from './useCreateExamForm';
import { LANGUAGES } from './languages';
import { useRouter } from 'next/navigation';
import { userStorage } from '../settings/InvalidateCache';
import Cookies from 'js-cookie';
import { UserItem } from '@/app/utils/account/userManagement';
import { canCreateSession } from '../settings/PlanManagement';

export default function CreateExamForm() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { state, actions } = useCreateExamForm();

  const [userData, setUserData] = useState<UserItem | null>(null);
  const userId = Cookies.get("userId") as any;

  const planType = userData?.planType;
  //const careerCreation = userData?.careerCreation;
  const assessmentCreation = userData?.assessmentCreation;
  //const interviewCreation = userData?.interviewCreation;
  //const alertCreation = userData?.alertCreation;
  
  const isAllowed = canCreateSession(planType, assessmentCreation);
  
    useEffect(() => {
      if (!userId) return;
  
      // Access the stored details instantly from localStorage
      const cachedDetails = userStorage.getUserData(userId);
      if (cachedDetails) {
        setUserData(cachedDetails);
      }
    }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true)

    try {
      await actions.handleSubmit(e, async (payload) => {
        //router.push('/dashboard');
      });
    } catch (error) {
      console.error('Failed to submit exam configuration:', error);
      alert('Failed to save exam profile. Please try again.');
    } finally{
       setIsSubmitting(false)
    }
  };

  
  
    if (isSubmitting) {
      return (
        <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-300 ${
          isDark ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-900'
        }`}>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-500/10 border 
           border-emerald-500/20 text-emerald-500 font-semibold">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Creating Assessments Session...</span>
          </div>
        </div>
      );
    }

  return (
    <div className={`min-h-screen transition-colors duration-300
     ${ isDark ? 'bg-zinc-90 text-zinc-100' : 'bg-zinc- text-zinc-900' }`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-4">
        
          <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight">
            Configure Your Exam Setup
          </h1>
          <p className={`text-base sm:text-md max-w-2xl mx-auto ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Specify your academic exam or professional certification details 
            to automatically generate relevant past questions, practice tests, and study guides.
          </p>
        </div>
        
        
                {/* Error Alert Display */}
        {state.apiError && (
            <div className="p-4 mt-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 flex 
              items-center gap-3 text-sm font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{state.apiError}</span>
          </div>
        )}


        {/* Form Container */}
        <form onSubmit={handleFormSubmit} className={`p-6 rounded-2xl border shadow-xl backdrop-blur-md transition-all ${
          isDark ? 'bg-zinc-900/80 border-zinc-700 shadow-zinc-950/50' 
          : 'bg-white/90 border-zinc-300 shadow-zinc-200/50'
        }`}>
          
          {/* STEP 1: CATEGORY TOGGLE */}
          <div className="space-y-4 ">
            <label className="text-xs font-bold uppercase tracking-wider  flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-500" /> 1. Select Category
            </label>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => actions.setCategory('PROGRAM')}
                className={`flex items-start gap-4 p-5 rounded-xl border-2 text-left 
                  transition-all relative overflow-hidden ${
                  state.category === 'ACADEMIC'
                    ? 'border-emerald-500 bg-emerald-500/5'
                    : isDark ? 'border-zinc-700 bg-zinc-800/40 hover:border-zinc-700' 
                    : 'border-zinc-300 bg-zinc-50 hover:border-zinc-300'
                }`}
              >
                <div className={`p-3 rounded-lg ${state.category === 'PROGRAM' ? 'bg-emerald-500 text-white' 
                  : isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-200 text-zinc-600'}`}>
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-xs sm:text-base ">Academic & Board Exams</h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    High school boards, national university entrance tests.
                  </p>
                </div>
                {state.category === 'PROGRAM' && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-4 right-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => actions.setCategory('COURSES')}
                className={`flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all relative overflow-hidden ${
                  state.category === 'COURSES'
                    ? 'border-emerald-500 bg-emerald-500/5'
                    : isDark ? 'border-zinc-700 bg-zinc-800/40 hover:border-zinc-700' 
                    : 'border-zinc-300 bg-zinc-50 hover:border-zinc-300'
                }`}
              >
                <div className={`p-3 rounded-lg ${state.category === 'COURSES' ? 'bg-emerald-500 text-white' 
                  : isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-zinc-200 text-zinc-600'}`}>
                  <Award className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-xs sm:text-base">Professional Certifications</h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                    Global industry accreditations e.g (Cybersecurity).
                  </p>
                </div>
                {state.category === 'COURSES' && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 absolute top-4 right-4" />
                )}
              </button>
            </div>
          </div>

          <hr className={`my-8 ${isDark ? 'border-zinc-700' : 'border-zinc-300'}`} />

          {/* STEP 2: DYNAMIC PATHS */}
          <AnimatePresence mode="wait">
              <motion.div
                key="professional-fields"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-500" /> 2. Professional Certification Track
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Exam Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="e.g. Solutions Architect Associate"
                      value={state.examName}
                      required
                      onChange={(e) => actions.setExamName(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                        focus:ring-emerald-500 transition ${
                        isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                        : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>


                  <div>
                    <label className="block text-xs font-medium mb-1.5">Exam Subject Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="Subject name"
                      value={state.programName}
                      required
                      onChange={(e) => actions.setProgramName(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                        focus:ring-emerald-500 transition ${
                        isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                        : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>


                  <div>
                    <label className="block text-xs font-medium mb-1.5">Semester Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      placeholder="Semester Name"
                      value={state.semesterName}
                      required
                      onChange={(e) => actions.setSemesterName(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                        focus:ring-emerald-500 transition ${
                        isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                        : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>


                  <div>
                    <label className="block text-xs font-medium mb-1.5">Semester Number <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      placeholder="e.g. 1"
                      value={state.semesterNumber}
                      required
                      onChange={(e) => actions.setSemesterNumber(e.target.value as any)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                        focus:ring-emerald-500 transition ${
                        isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                        : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                      }`}
                    />
                  </div>

                </div>

              </motion.div>
          </AnimatePresence>

          
                <div className="grid grid-cols-1 mt-4 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-xs font-medium mb-1.5">
                       How many questions you want this exam to have <span className="text-red-500">*</span>
                    </label>
                   
                    <input type="number" placeholder="e.g 50" value={state.questionCountOverride}  required
                    min={1} max={200} onChange={(e) => { const val = e.target.value;

                    if (val === "") {  actions.setQuestionCountOverride(1); return }

                    const num = Number(val); 
                    
                    if (num > 200) {actions.setQuestionCountOverride(200 as any);
                      } else if (num < 1) { actions.setQuestionCountOverride(1 as any);
                    } else {actions.setQuestionCountOverride(num as any);  }}}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                     focus:ring-emerald-500 transition ${
                     isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                     : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'}`}/>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5">
                       Provide the time limit of this exam (minuets)  <span className="text-red-500">*</span>
                    </label>
                   
                    <input type="number" placeholder="e.g 60" value={state.timeLimitMinutes}  required
                    min={1} max={300} onChange={(e) => { const val = e.target.value;
                    if (val === "") {  actions.setTimeLimitMinutes(10); return }
                    const num = Number(val); 
                    
                    if (num > 300) {actions.setTimeLimitMinutes(300 as any);
                      } else if (num < 1) { actions.setTimeLimitMinutes(10 as any);
                    } else {actions.setTimeLimitMinutes(num as any);  }}}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                     focus:ring-emerald-500 transition ${
                     isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                     : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'}`}/>
                  </div>

                </div>

          <hr className={`my-8 ${isDark ? 'border-zinc-700' : 'border-zinc-300'}`} />

          {/* STEP 3: AI TARGET STRATEGY */}
          <div className="space-y-6">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-emerald-500" /> 3. Target Strategy & AI Tuning
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-4">

              <div>
                <label className={`block text-xs font-medium mb-1.5`}>
                  Assessment will be in that language <span className="text-red-500">*</span>
                </label>
                  <div className="relative">
                   <Target className="absolute left-3 top-3 w-5 h-5 text-zinc-400" />

                  {/* [${lang.code.toUpperCase()}] */}
                <select value={state.language}  required
                   onChange={(e) => actions.setLanguage(e.target.value)}
                   className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                  focus:ring-emerald-500 transition appearance-none ${
                  isDark ? 'bg-zinc-950 border-zinc-700 text-white'
                  : 'bg-zinc-50 border-zinc-300 text-zinc-900' }`} >
                 <option value="English" disabled>  Select Language </option>
          
                  {LANGUAGES.map((lang) => (
                  <option  key={lang.code}   value={lang.code + lang.name} 
                  className={isDark ? 'bg-zinc-900 text-white'  : 'bg-white text-zinc-900'}>
                  {lang.nativeName !== lang.name 
                   ? `${lang.nativeName} — ${lang.name}`
                   : `${lang.name}`}
                  </option> ))}
                </select>
              
                  </div>
              </div>

              <div>
                <label className="block text-xs font-medium mb-1.5">Target Score / Grade Goal <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Target className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="e.g. 300+, 1000, 100%"
                    value={state.targetScore}
                    required
                    onChange={(e) => actions.setTargetScore(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 
                      focus:ring-emerald-500 transition ${
                      isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                      : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* AI Difficulty Selector */}
            <div>
              <label className="block text-xs font-medium mb-1.5">AI Engine Difficulty Mode <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  // { id: 'adaptive', label: 'Adaptive (Smart AI)' },
                  { id: 'FOUNDATIONAL', label: 'Foundational' },
                  { id: 'STANDARD', label: 'Standard Level' },
                  { id: 'HIGH_DISTINCTION', label: 'High Distinction' },
                ].map((diff) => (
                  <button
                    type="button"
                    key={diff.id}
                    onClick={() => actions.setDifficulty(diff.id as any)}
                    className={`p-3 text-xs font-medium rounded-xl border text-center transition ${
                      state.difficulty === diff.id
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500 font-bold'
                        : isDark ? 'border-zinc-700 bg-zinc-950/50 hover:bg-zinc-800' 
                        : 'border-zinc-300 bg-zinc-50 hover:bg-zinc-100'
                    }`}
                  >
                    {diff.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Prompt / Notes */}
            <div>
              <label className="block text-xs font-medium mb-1.5 -mt-2">
                Describe Your exam In details {state.examDescription.length}/1000  <span className="text-red-500">*</span></label>
              <textarea
                rows={3}
                maxLength={1000}
                placeholder=
                "Describe this exam you want practice and any spicipic details about this exam and the purpose of taking this exam for you."
                value={state.examDescription}
                required
                onChange={(e) => actions.setExamDescription(e.target.value)}
                className={`w-full p-2 h-32 rounded-xl border text-sm outline-none focus:ring-2 
                  focus:ring-emerald-500 transition ${
                  isDark ? 'bg-zinc-950 border-zinc-700 text-white placeholder-zinc-600' 
                  : 'bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-400'
                }`}
              />
            </div>

          </div>

          
        
                {/* Error Alert Display */}
        {state.apiError && (
            <div className="p-4 mt-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 flex 
              items-center gap-3 text-sm font-medium">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{state.apiError}</span>
          </div>
        )}

          {/* Submit */}
          <div className="mt-2 pt-4">

            {isAllowed ?
            (<button type="submit" disabled={state.isSubmitting}
              className="w-full py-4 px-6 rounded-xl font-bold text-white bg-emerald-600 
              hover:bg-emerald-500 active:scale-[0.99] transition shadow-lg shadow-emerald-500/25 
              flex items-center justify-center gap-2 text-base disabled:opacity-50">
              {state.isSubmitting ? (
                <> <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                 Creating Your Exam...</>
              ) : (
                <> Create Practice Exam <ArrowRight className="w-5 h-5" /></>
              )}
            </button>):
            (<button
                type="button"
                className="w-full flex justify-center px-8 py-3 bg-linear-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 
                hover:to-blue-700 text-white text-sm font-bold rounded-xl transition-all 
                items-center gap-2 shadow-lg shadow-emerald-500/25 opacity-100">
              {isSubmitting ? ( <span>Analyzing...</span> ) : (
                <a href="/dashboard/pricing" target=""  rel="">
                <span className='flex flex-row gap-2'>
                <Sparkles className="w-4 h-4 mt-0.5" />Upgrade Your Plan
                </span></a> )}
            </button>)}

          </div>

        </form>
      </div>
    </div>
  );
}