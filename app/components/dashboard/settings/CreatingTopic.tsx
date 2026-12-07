'use client';

import React from 'react';
import { Loader2Icon, XIcon } from 'lucide-react';
import { useTopicCreationSocket } from './useTopicCreationSocket';
import Cookies from 'js-cookie';

interface CreatingTopicProps {
  isCreating?: boolean;
  onTopicCreated?: () => void;
  onClose: () => void;
}

const IsCreatingTopic: React.FC<CreatingTopicProps> = ({ isCreating, onTopicCreated, onClose }) => {

  const userId = Cookies.get('userId') as any;
  const { isCreatingTopic, setIsCreatingTopic } = useTopicCreationSocket( userId, onTopicCreated );

  const visible = isCreating !== undefined ? isCreating : isCreatingTopic;

  if (!visible) return null;

  const handleDismiss = () => {
    setIsCreatingTopic(false);
    onClose();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-2 left-4 right-4 z-40 flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl text-white bg-emerald-800/95 border-2 border-emerald-500 shadow-lg max-w-2xl w-full">
        <div className="flex items-center gap-2 min-w-0">
          <Loader2Icon className="w-4 h-4 shrink-0 animate-spin text-emerald-300" />
          <span className="text-xs sm:text-sm font-semibold truncate">
            Creating Topic...
          </span>
          <span className="text-xs text-emerald-200 hidde sm:inline">
            May take a few minutes
          </span>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss topic creation banner"
          className="p-1 rounded-lg hover:bg-emerald-700/70 text-emerald-100 transition-colors shrink-0"
        >
          <XIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default IsCreatingTopic;


// 'use client'
// import { Loader2Icon } from 'lucide-react';


// interface CreatingTopicProps {
//   onClose: () => void;
// }

// const IsCreatingTopic: React.FC<CreatingTopicProps> = ({ onClose }) => {

//   return (
//     <div onClick={onClose} className=''>
//         <div className='fixe flex flex-1 left-12 lg:left-60 justify-center rounded-xl
//         pt-2 h-10 text-white mt-6  w72 sm w-6xl
//          bg-emerald-800 border-2 border-emerald-500'>
//          <span className='text-sm font-medium'> Creating Topic...  </span> 
//          <Loader2Icon className='w-5 h-5 ml-2 animate-spin' /> <span className='ml-2 text-sm'>
//            May Take Few Minutes </span>
//         </div>
//     </div>
//   )
// }

// export default IsCreatingTopic