/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Smartphone, 
  Database, 
  Settings, 
  HelpCircle, 
  ShieldCheck, 
  Languages, 
  Eye, 
  BookOpen,
  UserCheck
} from 'lucide-react';
import { 
  UserProfile, 
  UserRole, 
  Language, 
  Announcement, 
  EventEntity, 
  Grievance, 
  Volunteer, 
  VolunteerTask, 
  Job, 
  Business, 
  BloodDonor, 
  Campaign,
  Membership 
} from './types';
import { 
  MOCK_USERS, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_EVENTS, 
  INITIAL_VOLUNTEER_TASKS, 
  INITIAL_GRIEVANCES, 
  INITIAL_JOBS, 
  INITIAL_BUSINESSES, 
  INITIAL_BLOOD_DONORS, 
  INITIAL_CAMPAIGNS 
} from './data';
import { MobileApp } from './components/MobileApp';
import { AdminPanel } from './components/AdminPanel';
import { SchemaViewer } from './components/SchemaViewer';

export default function App() {
  // Global Shared States (In-Memory Simulator State Engine)
  const [language, setLanguage] = useState<Language>('ta'); // Tamil by default for Tamil Nadu audience focus
  const [viewMode, setViewMode] = useState<'mobile' | 'admin' | 'db_schema'>('mobile');
  
  // States holding in-memory simulated database records
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [events, setEvents] = useState<EventEntity[]>(INITIAL_EVENTS);
  const [grievances, setGrievances] = useState<Grievance[]>(INITIAL_GRIEVANCES());
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [businesses, setBusinesses] = useState<Business[]>(INITIAL_BUSINESSES);
  const [bloodDonors, setBloodDonors] = useState<BloodDonor[]>(INITIAL_BLOOD_DONORS);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  
  const [volunteers, setVolunteers] = useState<Volunteer[]>([
    { id: 'v-1', userId: 'usr-002', status: 'Approved', points: 350, skills: ['Census', 'Logistics'], tasksCompleted: 2, createdAt: '2025-05-15T14:30:00Z' },
    { id: 'v-2', userId: 'usr-003', status: 'Approved', points: 1500, skills: ['Teaching', 'Management'], tasksCompleted: 8, createdAt: '2025-01-20T09:15:00Z' }
  ]);
  
  const [tasks, setTasks] = useState<VolunteerTask[]>(INITIAL_VOLUNTEER_TASKS);

  // Authenticated user state
  // Initialized to Senthamizhan (Member Account) for elegant out-of-the-box user review, but lets them test logout/register easily!
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(MOCK_USERS[1]);

  // Auth Operations
  const handleLogin = (mobile: string, pass: string): boolean => {
    // Simple mock authentication system
    const matchedUser = users.find(u => u.mobileNumber === mobile);
    if (matchedUser) {
      setCurrentUser(matchedUser);
      return true;
    }
    return false;
  };

  const handleRegister = (newProfile: UserProfile) => {
    setUsers(prev => [newProfile, ...prev]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Language Toggle
  const handleLanguageToggle = () => {
    setLanguage(prev => prev === 'en' ? 'ta' : 'en');
  };

  // Grievance Actions
  const handleAddGrievance = (newGr: Grievance) => {
    setGrievances(prev => [newGr, ...prev]);
  };

  const handleUpdateGrievance = (id: string, status: 'Submitted' | 'In Progress' | 'Resolved', response: string) => {
    setGrievances(prev => prev.map(g => {
      if (g.id === id) {
        return { ...g, status, adminResponse: response };
      }
      return g;
    }));
  };

  // Admin announcement broadcasting
  const handleAddAnnouncement = (
    title: string, 
    titleTa: string, 
    content: string, 
    contentTa: string, 
    category: 'Welfare' | 'Press' | 'District' | 'Leadership',
    customDistrict?: string
  ) => {
    const newAnn: Announcement = {
      id: 'news-' + Date.now(),
      title,
      titleTa,
      content,
      contentTa,
      category,
      districtName: customDistrict,
      imageUrl: category === 'Welfare' ? 'https://images.unsplash.com/photo-1541944743827-e04aa6427c33?w=600' : 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600',
      createdAt: new Date().toISOString()
    };
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const handleAddEvent = (evt: EventEntity) => {
    setEvents(prev => [evt, ...prev]);
  };

  const handleAddTask = (tsk: VolunteerTask) => {
    setTasks(prev => [tsk, ...prev]);
  };

  const handleApproveVolunteer = (userId: string) => {
    const isExist = volunteers.some(v => v.userId === userId);
    if (!isExist) {
      const newV: Volunteer = {
        id: 'v-' + Date.now(),
        userId,
        status: 'Approved',
        points: 50,
        skills: ['General Support'],
        tasksCompleted: 0,
        createdAt: new Date().toISOString()
      };
      setVolunteers(prev => [...prev, newV]);
    }
  };

  const handleAddJob = (job: Job) => {
    setJobs(prev => [job, ...prev]);
  };

  const handleAddBusiness = (biz: Business) => {
    setBusinesses(prev => [biz, ...prev]);
  };

  const handleAddDonor = (donor: BloodDonor) => {
    setBloodDonors(prev => [donor, ...prev]);
  };

  const handleAddDonation = (campId: string, campTitle: string, amount: number) => {
    // Increment specific campaign raised amounts
    setCampaigns(prev => prev.map(c => {
      if (c.id === campId) {
        return { ...c, raisedAmount: c.raisedAmount + amount };
      }
      return c;
    }));
  };

  const handleRegisterEvent = (eventId: string) => {
    // Mock record increment registered count on event
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        return { ...e, registeredCount: e.registeredCount + 1 };
      }
      return e;
    }));
  };

  const handleRegisterVolunteer = () => {
    if (currentUser) {
      handleApproveVolunteer(currentUser.id);
    }
  };

  const isVolunteerApproved = currentUser ? volunteers.some(v => v.userId === currentUser.id && v.status === 'Approved') : false;

  return (
    <div className="bg-[#121212] min-h-screen w-full flex items-center justify-center antialiased selection:bg-[#D62828] selection:text-white p-0 md:p-6">
      <div className="w-full h-screen md:h-[840px] md:max-w-[412px] md:rounded-[40px] md:shadow-2xl md:border-8 md:border-zinc-800 overflow-hidden bg-[#F8F9FA] relative flex flex-col justify-between">
        
        {viewMode === 'admin' ? (
          <div className="w-full h-full overflow-y-auto bg-slate-100 flex flex-col justify-between relative">
            <div className="flex bg-[#121212] px-4 py-3 border-b border-zinc-800 justify-between items-center text-white text-[10px] uppercase font-mono tracking-wider shrink-0">
              <span className="text-[#FFC107] font-bold">SAIDAI IMRAN PUBLIC CONNECT</span>
              <button 
                onClick={() => setViewMode('mobile')}
                className="bg-[#D62828] hover:bg-[#FFC107] hover:text-[#121212] px-2.5 py-1 rounded text-[9px] font-bold transition text-white uppercase font-sans cursor-pointer"
              >
                ← App View
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <AdminPanel 
                users={users}
                events={events}
                grievances={grievances}
                volunteers={volunteers}
                tasks={tasks}
                campaigns={campaigns}
                jobs={jobs}
                businesses={businesses}
                bloodDonors={bloodDonors}
                onUpdateGrievance={handleUpdateGrievance}
                onAddAnnouncement={handleAddAnnouncement}
                onAddEvent={handleAddEvent}
                onAddTask={handleAddTask}
                onApproveVolunteer={handleApproveVolunteer}
                onAddJob={handleAddJob}
                onAddBusiness={handleAddBusiness}
              />
            </div>
          </div>
        ) : (
          <MobileApp 
            language={language}
            onLanguageToggle={handleLanguageToggle}
            currentUser={currentUser}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
            announcements={announcements}
            events={events}
            grievances={grievances}
            onAddGrievance={handleAddGrievance}
            jobs={jobs}
            businesses={businesses}
            bloodDonors={bloodDonors}
            campaigns={campaigns}
            onAddDonor={handleAddDonor}
            onAddDonation={handleAddDonation}
            onRegisterEvent={handleRegisterEvent}
            onRegisterVolunteer={handleRegisterVolunteer}
            isVolunteerApproved={isVolunteerApproved}
            onVerifyQR={(code) => alert('Simulated attendance checkin verified: ' + code)}
            onOpenAdmin={() => setViewMode('admin')}
          />
        )}

      </div>
    </div>
  );
}
