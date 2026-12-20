'use client';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { ArrowRightCircle, HomeIcon, MailIcon, School, 
LockIcon, MessageCircle,  VideoIcon, ShieldCheck,
BookAIcon,
BookIcon,
BookOpen} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import {  CurrencyDollarIcon } from '@heroicons/react/24/solid';
import {  Cog6ToothIcon} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie'; 

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {

  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pathname = usePathname();
  const router = useRouter();
    
      useEffect(() => {
        
          const userId =  Cookies.get('userId');
          const token = Cookies.get('accessToken');
          const isAuthenticated = Cookies.get('isAuthenticated');
    
          if (!userId && !token && !isAuthenticated) {
            router.push('/auth/signin');
          } 
        
      }, []);
  

  const newTabLinks = ['/contact', '/', '/feedback', '/support', '/#faq', '/pricing', '/terms-of-service', '/privacy-policy' ];

  const navItems = [

    {
      section: 'Lectures & Research',
      items: [ 
        { name: 'Study Programs', href: '/dashboard/main', icon: School },
        { name: 'Academy Docs', href: '/dashboard/settings/docs', icon: BookOpen},
        { name: 'Account Settings', href: '/dashboard/settings', icon:  Cog6ToothIcon },
      ],
    },

    {
      section: 'Contacts & Pricing',
      items: [
        { name: 'Contact Us Here', href: '/dashboard/contact', icon: MailIcon },
        { name: 'Send Feedback', href: '/dashboard/feedback', icon: MessageCircle },
        { name: 'Pricing Systems', href: '/dashboard/pricing', icon: CurrencyDollarIcon },
      ],
    },

    {
      section: 'Privacy & Terms',
      items: [
        { name: 'Privacy Policy', href: '/dashboard/privacy', icon: LockIcon },
        { name: 'Terms of Service', href: '/dashboard/terms', icon: LockIcon },
        { name: 'Go Landing Page', href: '/', icon: ArrowRightCircle },
      ],
    },

  ];

  return (
    <div className={`  ${theme === 'dark' ? 'bg-zinc-900 text-zinc-100' : 'bg-white text-zinc-900'}`}>
  
     {isOpen && (
        <div
          className="fixed inset-0 bg-zinc-900 bg-opacity-75 w- z-40 xl:hidden"
          onClick={onClose}
        ></div>
      )} 

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-52 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                  xl:translate-x-0 transition-transform duration-300 ease-in-out
                  ${theme === 'dark' ? 'bg-zinc-900 border-r border-zinc-700' : 'bg-white border-r border-zinc-300'}
                  flex flex-col shadow-lg xl:shadow-none`}
      >
        
        <div className={`p-5 flex items-center justify-between
                          ${theme === 'dark' ? 'bg-zinc-900 text-white' : 'bg-white text-zinc-600'}
                          border-b ${theme === 'dark' ? 'border-zinc-700 ' : 'border-zinc-300'}`}>
          <Link href="/dashboard/main" className="text-lg font-extrabold text-brand-primary">
          <p className='flex flex-row'> <HomeIcon size={26}/>  <span className='ml-2'>InfoBeatLive</span></p> 
          </Link>
         
          <button onClick={onClose} className="xl:hidden p-2 -ml-10
             rounded-md text-zinc-400 hover:bg-zinc-200 hover:text-zinc-600">
             <XMarkIcon className="h-6 w-6" />
          </button>

        </div>

        <nav className={`flex-1 overflow-y-auto p-4 custom-scrollbar
                          ${theme === 'dark' ? 'bg-zinc-900' : 'bg-white'}`}>
          {navItems.map((section, sectionIndex) => (
            <div key={sectionIndex} className="mb-3">
              <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3
                              ${theme === 'dark' ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {section.section}
              </h3>
              <ul>
                {section.items.map((item, itemIndex) => {
                  const isActive = pathname === item.href;
                  const openInNewTab = newTabLinks.includes(item.href);

                  return (
                    <li key={itemIndex} className="mb-1">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        target={openInNewTab ? "_blank" : undefined}
                        rel={openInNewTab ? "noopener noreferrer" : undefined}
                        className={`flex items-center p-3 py-4 rounded-lg text-sm font-medium transition-colors duration-200
                                   ${isActive
                                      ? `border ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800 border-zinc-700' 
                                        : 'text-zinc-700 hover:bg-zinc-100 border-zinc-300'}`
                                      : ` ${theme === 'dark' ? 'text-zinc-300 hover:bg-zinc-800 border-zinc-700' 
                                        : 'text-zinc-700 hover:bg-zinc-100 border-zinc-300'}`
                                    }`}
                      >
                        <item.icon className="h-5 w-5 mr-3 shrink-0" />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

      <div
        className={`p-3 m-3 rounded-lg border shrink-0 ${
          isDark ? ' border-zinc-700' : ' border-zinc-300' }`} >
        <a href="/dashboard/main">
        <button className="w-full py-1.5 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-500 
        text-black text-[11px] font-semibold shadow-sm transition-colors">
         InfoBeatLive Academy
        </button></a>
      </div>

       <div
        className={`p-4 border-t flex items-center justify-between shrink-0 ${
          isDark ? 'border-zinc-700' : 'border-zinc-300'
        }`}
      >
        <div className={`flex items-center gap- border w-full rounded-md p-2 overflow-hidden
          ${isDark ? 'border-zinc-700' : 'border-zinc-300'} `}>
        
           <ShieldCheck className="w-10 h-10 text-emerald-500" />

          <div className="flex flex-col truncate">
            <span
              className={`text-xs font-bold truncate ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              InfoBeatLive AI
            </span>
            <span
              className={`text-[10px] flex items-center gap-1 ${
                isDark ? 'text-emerald-500' : 'text-emerald-600' }`} >
              
               <button className="w-full rounded-lg borde text-xs font-bold shadow-sm transition-colors">
              Academic Programs </button>

            </span>
          </div>
        </div>

      </div>

      </aside>


    </div>
  );
};

export default Sidebar;
