'use client';
import React from 'react';
import { Loader2Icon, XIcon } from 'lucide-react';
import { useProgramCreationSocket } from './useProgramCreationSocket';
import Cookies from 'js-cookie';

interface CreatingProgramProps {
  isCreating?: boolean;
  onClose: () => void;
}

const IsCreatingProgram: React.FC<CreatingProgramProps> = ({ isCreating, onClose }) => {

  const userId = Cookies.get('userId') as any;
  const { isCreatingProgram, setIsCreatingProgram } =  useProgramCreationSocket(userId);

  const visible = isCreating !== undefined ? isCreating : isCreatingProgram;

  if (!visible) return null;

  const handleDismiss = () => {
    setIsCreatingProgram(false);
    onClose();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-2.5 left-4 right-4 xl:left-64 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl text-white bg-emerald-800/95 border-2 border-emerald-500 shadow-lg max-w-2xl w-full">
        <div className="flex items-center gap-2 min-w-0">
          <Loader2Icon className="w-4 h-4 shrink-0 animate-spin text-emerald-300" />
          <span className="text-xs sm:text-sm font-semibold truncate">
            Creating Program...
          </span>
          <span className="text-[11px] sm:text-sm  text-emerald-200 hidde sm:inline">
            May take a few minutes
          </span>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss program creation banner"
          className="p-1 rounded-lg hover:bg-emerald-700/70 text-emerald-100 transition-colors shrink-0"
        >
          <XIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default IsCreatingProgram;

// 'use client'
// import { Loader2Icon } from 'lucide-react';


// interface CreatingProgramProps {
//   onClose: () => void;
// }

// const IsCreatingProgram: React.FC<CreatingProgramProps> = ({ onClose }) => {

//   return (
//     <div onClick={onClose} className=''>
//         <div className='fixe flex flex-1 left-12 lg:left-60 justify-center rounded-xl
//         pt-2 h-10 text-white mt-6  w72 sm w-6xl
//          bg-emerald-800 border-2 border-emerald-500'>
//          <span className='text-sm font-medium'> Creating Program...  </span> 
//          <Loader2Icon className='w-5 h-5 ml-2 animate-spin' /> <span className='ml-2 text-sm'>
//            May Take Few Minutes </span>
//         </div>
//     </div>
//   )
// }

// export default IsCreatingProgram