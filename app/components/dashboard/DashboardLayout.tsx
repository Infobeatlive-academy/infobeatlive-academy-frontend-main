'use client';
import React, { useState, ReactNode, useEffect } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useTheme } from '../../context/ThemeContext';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; 

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { theme } = useTheme();
    const router = useRouter();

      useEffect(() => {
        
          const userId =  Cookies.get('userId');
          const token = Cookies.get('accessToken');
          const isAuthenticated = Cookies.get('isAuthenticated');
    
          if (!userId && !token && !isAuthenticated) {
            router.push('/auth/signin');
          } 
        
      }, []);

  return (
 
    <div className={` flex min-h-screen overflow-hidden ${theme === 'dark' ? 'bg-zinc-900 text-zinc-100' 
    : 'bg-white text-zinc-900'}`}>
    
     
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

    
      <div className="flex-1 flex  flex-col overflow-hidden"> 

        <Topbar onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />

     
        <main className={`flex-1 p-0 xl:ml-52 md:p-0 xl:p-0 mt-6 overflow-auto ${theme === 'dark' ? 'bg-zinc-900' 
          : 'bg-white'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
