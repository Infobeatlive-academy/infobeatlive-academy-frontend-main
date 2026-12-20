'use client'
import { useEffect, useState } from "react";
import { NavigationTab, StudyPlan } from "../components/home/utils";
import { InstitutionalHeader } from "../components/home/InstitutionalHeader";
import { HomePageView } from "../components/home/HomePage";
import { InstitutionalFooter } from "../components/home/Footer";
import { HowItWorksPageView } from "../components/home/HowItWorks";
import { Faqs } from "../components/home/Faqs";
import { CircleDollarSign, Globe, HomeIcon, LucideIcon, Mail, UsersIcon } from "lucide-react";
import FeedbackPageHome from "../components/dashboard/feedback/FeedbackPageHome";
import ContactUsPageHome from "../components/dashboard/contact/ContactPageHome";
import {  PricingSection } from "../components/home/PricingSection";
import WatchedVideoDemoPageHome from "../components/home/WatchedVideoDemoPage";
import AcademyDocsPageHome from "../components/home/docs/AcademyDocsPageHome";

type TabId =
  | 'home'
  | 'how-it-works'
  | 'pricing'
  | 'contact'
  | 'feedback'
  | 'demo';

type NavItem = {
  id: TabId;
  icon: LucideIcon;
  label: string;
  href: string;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [selectedPlanDetail, setSelectedPlanDetail] = useState<StudyPlan | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const navItems: NavItem[] = [
    { id: 'home', icon: HomeIcon, label: 'Home', href: '#' },
    { id: 'demo', icon:  Globe, label: 'Video Demo', href: '#' },
    { id: 'contact', icon:  UsersIcon, label: 'Contact', href: '#' },
    { id: 'pricing', icon: CircleDollarSign, label: 'Pricing', href: '#' },
    { id: 'feedback', icon: Mail, label: 'Feedback', href: '#' },
  ];

  return (
    <div className="min-h-screen bg-[#08090D] text-zinc-100 font-sans antialiased
     selection:bg-amber-400/20 selection:text-amber-300 relative overflow-x-hidden">
    
      <div className="h-1 w-full bg-linear-0-to-r from-amber-500/0 via-amber-400 to-amber-500/0" />

      <InstitutionalHeader activeTab={activeTab} setActiveTab={setActiveTab} 
      onOpenAuth={() => setAuthModalOpen(true)} />

      <main className="min-h-[calc(100vh-80px)]">

        {activeTab === 'home' && (  <HomePageView onNavigate={setActiveTab} onOpenAuth={() => setAuthModalOpen(true)}  /> )} 
        {activeTab === 'how-it-works' && <HowItWorksPageView /> }
        {activeTab === 'pricing' && ( <PricingSection /> )}
        {activeTab === 'contact' && <ContactUsPageHome /> }
        {activeTab === 'feedback' && <FeedbackPageHome /> }
        {activeTab === 'demo' && <WatchedVideoDemoPageHome /> }
        {activeTab === 'docs' && <AcademyDocsPageHome />}

      </main>

      <Faqs /> 

      <InstitutionalFooter onNavigate={setActiveTab} />

       <div className="fixed bottom-0 left-0 right-0 bg-neutral-950 backdrop-neutral-xl  border-t-4 px-6 py-3 flex 
      justify-between items-center rounded-t-2xl border-white md:hidden z-50">
        
        {navItems.map((item) => ( <button   key={item.id} onClick={() => { setActiveTab(item.id);  }}
        className={`flex flex-col items-center gap-1 ${ activeTab === item.id ? 'text-emerald-600' : 'text-white' }`} >
        <span className="flex flex-col items-center gap-1"> <item.icon size={22} />
        <span className="text-[10px] font-bold uppercase tracking-wider"> {item.label} </span></span> </button> ))}

      </div>

    </div>
  );
}