/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  FileText, 
  Activity, 
  DollarSign, 
  FileCheck, 
  ShieldAlert, 
  Megaphone, 
  Plus, 
  CheckCircle, 
  AlertTriangle, 
  MessageSquare, 
  Phone, 
  Tag, 
  Briefcase, 
  MapPin, 
  Award,
  Database,
  Eye,
  Send,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  Legend 
} from 'recharts';
import { 
  UserProfile, 
  Grievance, 
  EventEntity, 
  Volunteer, 
  VolunteerTask, 
  Campaign, 
  UserRole,
  Job,
  Business,
  BloodDonor
} from '../types';

interface AdminPanelProps {
  users: UserProfile[];
  grievances: Grievance[];
  events: EventEntity[];
  volunteers: Volunteer[];
  tasks: VolunteerTask[];
  campaigns: Campaign[];
  jobs: Job[];
  businesses: Business[];
  bloodDonors: BloodDonor[];
  onUpdateGrievance: (id: string, status: 'Submitted' | 'In Progress' | 'Resolved', response: string) => void;
  onAddAnnouncement: (title: string, titleTa: string, content: string, contentTa: string, category: 'Welfare' | 'Press' | 'District' | 'Leadership', customDistrict?: string) => void;
  onAddEvent: (event: EventEntity) => void;
  onAddTask: (task: VolunteerTask) => void;
  onApproveVolunteer: (userId: string) => void;
  onAddJob: (job: Job) => void;
  onAddBusiness: (biz: Business) => void;
}

export function AdminPanel({
  users,
  grievances,
  events,
  volunteers,
  tasks,
  campaigns,
  jobs,
  businesses,
  bloodDonors,
  onUpdateGrievance,
  onAddAnnouncement,
  onAddEvent,
  onAddTask,
  onApproveVolunteer,
  onAddJob,
  onAddBusiness
}: AdminPanelProps) {
  
  const [activeTab, setActiveTab] = useState<'overview' | 'members' | 'grievances' | 'announcements' | 'events' | 'tasks' | 'jobs' | 'communications'>('overview');
  
  // Selected state for editing grievance response
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
  const [grievanceReplyText, setGrievanceReplyText] = useState('');
  const [grievanceStatusToSet, setGrievanceStatusToSet] = useState<'Submitted' | 'In Progress' | 'Resolved'>('In Progress');

  // Announcement Form State
  const [annTitle, setAnnTitle] = useState('');
  const [annTitleTa, setAnnTitleTa] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annContentTa, setAnnContentTa] = useState('');
  const [annCategory, setAnnCategory] = useState<'Welfare' | 'Press' | 'District' | 'Leadership'>('Welfare');
  const [annDistrict, setAnnDistrict] = useState('');
  const [annSuccessMessage, setAnnSuccessMessage] = useState('');

  // Event Form State
  const [evtTitle, setEvtTitle] = useState('');
  const [evtTitleTa, setEvtTitleTa] = useState('');
  const [evtDescription, setEvtDescription] = useState('');
  const [evtDescriptionTa, setEvtDescriptionTa] = useState('');
  const [evtDate, setEvtDate] = useState('');
  const [evtTime, setEvtTime] = useState('');
  const [evtLocation, setEvtLocation] = useState('');
  const [evtLocationTa, setEvtLocationTa] = useState('');
  const [evtCategory, setEvtCategory] = useState<'Meeting' | 'Medical Camp' | 'Blood Donation' | 'Youth' | 'Women' | 'Education'>('Meeting');
  const [evtSuccessMessage, setEvtSuccessMessage] = useState('');

  // Communicaton Simulator State
  const [commChannel, setCommChannel] = useState<'sms' | 'whatsapp' | 'email' | 'push'>('push');
  const [commTarget, setCommTarget] = useState<'all' | 'coordinators' | 'volunteers' | 'district_chennai' | 'district_madurai'>('all');
  const [commMessage, setCommMessage] = useState('');
  const [commSubject, setCommSubject] = useState('');
  const [commSentStatus, setCommSentStatus] = useState(false);

  // Volunteer Task Form State
  const [taskTitle, setTaskTitle] = useState('');
  const [taskTitleTa, setTaskTitleTa] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskPoints, setTaskPoints] = useState(100);
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskSuccess, setTaskSuccess] = useState('');

  // Compute stats
  const totalRevenue = users.filter(u => u.role !== UserRole.STATE_COORDINATOR).length * 500; // Calculated based on joined users paying 500 annual fee
  const activeMembersCount = users.length;
  const pendingGrievances = grievances.filter(g => g.status !== 'Resolved').length;
  const approvedVolunteers = volunteers.filter(v => v.status === 'Approved').length;
  
  // Custom theme colors matching branding specification
  const COLORS = ['#D62828', '#FFC107', '#121212', '#28A745', '#17A2B8', '#6F42C1'];

  // Data aggregations for analytical charts
  const districtPerformanceData = [
    { name: 'Chennai', members: users.filter(u => u.district === 'Chennai').length, complaints: grievances.filter(g => g.district === 'Chennai').length },
    { name: 'Madurai', members: users.filter(u => u.district === 'Madurai').length, complaints: grievances.filter(g => g.district === 'Madurai').length },
    { name: 'Coimbatore', members: users.filter(u => u.district === 'Coimbatore').length, complaints: grievances.filter(g => g.district === 'Coimbatore').length },
    { name: 'Trichy', members: users.filter(u => u.district === 'Trichy' || u.district === 'Tiruchirappalli (Trichy)').length, complaints: grievances.filter(g => g.district === 'Trichy' || g.district === 'Tiruchirappalli (Trichy)').length },
    { name: 'Salem', members: users.filter(u => u.district === 'Salem').length, complaints: grievances.filter(g => g.district === 'Salem').length },
    { name: 'Others', members: users.filter(u => !['Chennai','Madurai','Coimbatore','Trichy','Tiruchirappalli (Trichy)','Salem'].includes(u.district)).length, complaints: grievances.filter(g => !['Chennai','Madurai','Coimbatore','Trichy','Tiruchirappalli (Trichy)','Salem'].includes(g.district)).length }
  ];

  const categoryComplaintsData = [
    { name: 'Road Quality', value: grievances.filter(g => g.category === 'Road').length },
    { name: 'Water Issues', value: grievances.filter(g => g.category === 'Water').length },
    { name: 'Govt Services', value: grievances.filter(g => g.category === 'Government Services').length },
    { name: 'Welfare Request', value: grievances.filter(g => g.category === 'Welfare Request').length },
    { name: 'Suggestions', value: grievances.filter(g => g.category === 'Suggestion').length },
  ].filter(item => item.value > 0);

  // Weekly membership signup growth (mock curve)
  const signupTrendData = [
    { week: 'Week 1', Signups: 5 },
    { week: 'Week 2', Signups: 12 },
    { week: 'Week 3', Signups: 19 },
    { week: 'Week 4', Signups: 26 },
    { week: 'Week 5', Signups: 34 },
    { week: 'Current Week', Signups: users.length }
  ];

  const handleGrievanceSubmitResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGrievance) return;
    onUpdateGrievance(selectedGrievance.id, grievanceStatusToSet, grievanceReplyText);
    setSelectedGrievance(null);
    setGrievanceReplyText('');
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;
    onAddAnnouncement(annTitle, annTitleTa || annTitle, annContent, annContentTa || annContent, annCategory, annDistrict || undefined);
    setAnnSuccessMessage('Announcement broadcasted and notifications pushed successfully!');
    setAnnTitle('');
    setAnnTitleTa('');
    setAnnContent('');
    setAnnContentTa('');
    setTimeout(() => setAnnSuccessMessage(''), 3000);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle || !evtDate || !evtLocation) return;
    const newEvent: EventEntity = {
      id: 'evt-' + Date.now(),
      title: evtTitle,
      titleTa: evtTitleTa || evtTitle,
      description: evtDescription,
      descriptionTa: evtDescriptionTa || evtDescription,
      date: evtDate,
      time: evtTime || '09:00 AM - 05:00 PM',
      location: evtLocation,
      locationTa: evtLocationTa || evtLocation,
      category: evtCategory,
      registeredCount: 0,
      qrCodeSurvey: 'SURVEY-' + evtTitle.substring(0, 3).toUpperCase() + '-' + Date.now().toString().slice(-4)
    };
    onAddEvent(newEvent);
    setEvtSuccessMessage('Welfare Event Created & Published Successfully!');
    setEvtTitle('');
    setEvtTitleTa('');
    setEvtDescription('');
    setEvtDescriptionTa('');
    setEvtDate('');
    setEvtTime('');
    setEvtLocation('');
    setEvtLocationTa('');
    setTimeout(() => setEvtSuccessMessage(''), 3000);
  };

  const handleCreateVolunteerTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle || !taskDueDate) return;
    const newTask: VolunteerTask = {
      id: 'task-' + Date.now(),
      title: taskTitle,
      titleTa: taskTitleTa || taskTitle,
      description: taskDesc,
      status: 'Pending',
      pointsValue: Number(taskPoints),
      dueDate: taskDueDate
    };
    onAddTask(newTask);
    setTaskSuccess('New task posted to volunteer portal!');
    setTaskTitle('');
    setTaskTitleTa('');
    setTaskDesc('');
    setTaskPoints(100);
    setTaskDueDate('');
    setTimeout(() => setTaskSuccess(''), 3000);
  };

  const handleCommunicationSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commMessage) return;
    setCommSentStatus(true);
    setTimeout(() => {
      setCommSentStatus(false);
      setCommMessage('');
      setCommSubject('');
    }, 2500);
  };

  return (
    <div className="bg-slate-100 min-h-screen text-slate-800 font-sans pb-12">
      {/* Admin Web Header */}
      <header className="bg-[#121212] text-white py-4 px-6 sticky top-0 z-30 flex items-center justify-between border-b border-[#D62828] shadow-md">
        <div className="flex items-center space-x-3">
          <div className="bg-[#D62828] text-[#FFC107] p-2 rounded-lg font-display font-bold text-lg tracking-wider flex items-center">
            S
          </div>
          <div>
            <h1 className="font-display font-extrabold tracking-tight text-lg">SAIDAI IMRAN PUBLIC CONNECT</h1>
            <p className="text-xs text-[#FFC107] tracking-widest uppercase font-mono">SAIDAI IMRAN PUBLIC CONNECT ADMIN</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="bg-[#D62828]/20 border border-[#D62828] text-[#D62828] text-[10px] font-bold px-2 py-1 rounded">
            SUPER ADMIN
          </span>
          <span className="text-sm font-mono text-slate-400">auth: admin@saidaiimran.org</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1 bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col space-y-1">
          <p className="text-xs font-bold text-slate-400 px-3 uppercase tracking-wider mb-2">MANAGEMENT SECTORS</p>
          
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'overview' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Activity size={16} className={activeTab === 'overview' ? 'text-[#FFC107]' : ''} />
            <span>Overview & Analytics</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('members')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'members' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Users size={16} className={activeTab === 'members' ? 'text-[#FFC107]' : ''} />
            <span>Members & Volunteers</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('grievances')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'grievances' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <FileText size={16} className={activeTab === 'grievances' ? 'text-[#FFC107]' : ''} />
            <div className="flex-1 flex justify-between items-center">
              <span>Grievances Desk</span>
              {pendingGrievances > 0 && <span className="bg-[#D62828] text-white text-[10px] h-4 px-1 rounded-full flex items-center justify-center font-bold">{pendingGrievances}</span>}
            </div>
          </button>
          
          <button 
            onClick={() => setActiveTab('announcements')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'announcements' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Megaphone size={16} className={activeTab === 'announcements' ? 'text-[#FFC107]' : ''} />
            <span>Push Announcements</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('events')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'events' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Plus size={16} className={activeTab === 'events' ? 'text-[#FFC107]' : ''} />
            <span>Welfare Programs</span>
          </button>

          <button 
            onClick={() => setActiveTab('tasks')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'tasks' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Award size={16} className={activeTab === 'tasks' ? 'text-[#FFC107]' : ''} />
            <span>Volunteer Tasks</span>
          </button>

          <button 
            onClick={() => setActiveTab('jobs')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'jobs' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <Briefcase size={16} className={activeTab === 'jobs' ? 'text-[#FFC107]' : ''} />
            <span>Post Jobs Portal</span>
          </button>

          <button 
            onClick={() => setActiveTab('communications')}
            className={`w-full text-left py-2 px-3 rounded-lg flex items-center space-x-3 transition font-medium text-sm ${activeTab === 'communications' ? 'bg-[#121212] text-white' : 'hover:bg-slate-50 text-slate-600'}`}
          >
            <MessageSquare size={16} className={activeTab === 'communications' ? 'text-[#FFC107]' : ''} />
            <span>Broadcaster Engine</span>
          </button>

          <div className="pt-6 border-t border-slate-200 mt-6 font-mono text-[10px] text-slate-400">
            <p>Assign Hierarchy Filters:</p>
            <div className="flex flex-col space-y-1 mt-2">
              <span className="flex items-center"><span className="h-1.5 w-1.5 bg-[#D62828] rounded-full mr-2"></span>State Jurisdiction</span>
              <span className="flex items-center"><span className="h-1.5 w-1.5 bg-yellow-400 rounded-full mr-2"></span>All Districts Active</span>
            </div>
          </div>
        </aside>

        {/* Admin Content Area */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Dashboard Quick Stats */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Total Members</p>
                    <h3 className="text-3xl font-display font-black tracking-tight text-slate-800 mt-1">{activeMembersCount}</h3>
                    <p className="text-xs text-emerald-600 mt-1 font-semibold">100% Verified profiles</p>
                  </div>
                  <div className="bg-slate-100 text-[#121212] p-3 rounded-xl">
                    <Users size={24} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Annual Welfare Cash</p>
                    <h3 className="text-3xl font-display font-black tracking-tight text-slate-800 mt-1">₹{totalRevenue.toLocaleString()}</h3>
                    <p className="text-xs text-slate-500 mt-1">₹500 / membership</p>
                  </div>
                  <div className="bg-[#D62828]/10 text-[#D62828] p-3 rounded-xl">
                    <DollarSign size={24} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Welfare Volunteers</p>
                    <h3 className="text-3xl font-display font-black tracking-tight text-slate-800 mt-1">{volunteers.length}</h3>
                    <p className="text-xs text-[#FFC107] font-semibold mt-1">{approvedVolunteers} Approved & Active</p>
                  </div>
                  <div className="bg-amber-50 text-amber-600 p-3 rounded-xl">
                    <Award size={24} />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Pending Grievances</p>
                    <h3 className="text-3xl font-display font-black tracking-tight text-[#D62828] mt-1">{pendingGrievances}</h3>
                    <p className="text-xs text-amber-500 mt-1 font-bold">Needs resolution response</p>
                  </div>
                  <div className="bg-red-50 text-red-500 p-3 rounded-xl">
                    <FileText size={24} />
                  </div>
                </div>
              </div>

              {/* Analytical Charts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Signups Growth Graph */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-wide text-slate-800 mb-4 font-display flex items-center justify-between">
                    <span>ORGANIZATION MEMBERSHIP GROWTH</span>
                    <span className="text-xs font-mono text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">Upward Trend</span>
                  </h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={signupTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip />
                        <Line type="monotone" dataKey="Signups" stroke="#D62828" strokeWidth={3} activeDot={{ r: 8 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* District Performance */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-wide text-slate-800 mb-4 font-display">
                    DISTRICT-WISE ENROLLMENT & PROBLEMS
                  </h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={districtPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                        <YAxis stroke="#94a3b8" fontSize={11} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Bar dataKey="members" fill="#121212" name="Members Joined" />
                        <Bar dataKey="complaints" fill="#D62828" name="Grievances Submitted" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Complaints Category Donut Chart */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="text-sm font-semibold tracking-wide text-slate-800 mb-4 font-display">
                    GRIEVANCES BY SUBMITTED CATEGORY
                  </h4>
                  <div className="h-64 flex flex-col md:flex-row items-center justify-between">
                    <div className="w-1/2 h-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryComplaintsData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {categoryComplaintsData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="w-1/2 space-y-2">
                      {categoryComplaintsData.map((entry, index) => (
                        <div key={entry.name} className="flex items-center justify-between text-xs">
                          <div className="flex items-center space-x-2">
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                            <span className="text-slate-600 font-medium">{entry.name}</span>
                          </div>
                          <span className="font-bold text-slate-800">{entry.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Database Quick Stats */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-semibold tracking-wide text-slate-800 font-display flex items-center space-x-2">
                      <Database className="text-[#FFC107]" size={16} />
                      <span>COORDINATOR ASSIGNED INFRASTRUCTURE</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">Supervising live platform tables populated in local sandbox.</p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Registered Jobs</span>
                        <p className="text-lg font-bold text-slate-800 font-mono mt-0.5">{jobs.length}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Business Listings</span>
                        <p className="text-lg font-bold text-slate-800 font-mono mt-0.5">{businesses.length}</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Blood Donors Directory</span>
                        <p className="text-lg font-bold text-slate-800 font-mono mt-0.5">{bloodDonors.length} Donors</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <span className="text-[10px] uppercase font-mono text-slate-400 tracking-wider">Active Campaigns</span>
                        <p className="text-lg font-bold text-slate-800 font-mono mt-0.5">{campaigns.length}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-3 mt-4 text-xs text-slate-500 flex justify-between items-center font-mono">
                    <span>Host Status: Sandbox Engine Live</span>
                    <span className="text-emerald-500 font-bold">&#9679; ONLINE</span>
                  </div>
                </div>

              </div>
            </>
          )}

          {/* Members & Volunteers Tab */}
          {activeTab === 'members' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg text-slate-800">MEMBERSHIP DIRECTORY</h3>
                <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-mono font-medium">
                  {users.length} Records Connected
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 uppercase font-mono text-xs">
                      <th className="py-3 px-2">Member</th>
                      <th className="py-3 px-2">Role / Jurisdiction</th>
                      <th className="py-3 px-2">Demographic</th>
                      <th className="py-3 px-2">Blood Group</th>
                      <th className="py-3 px-2">Membership Fee</th>
                      <th className="py-3 px-2">Volunteering Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => {
                      const isVolunteer = volunteers.find(v => v.userId === user.id);
                      return (
                        <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition">
                          <td className="py-3 px-2 flex items-center space-x-3">
                            <img 
                              src={user.profilePhoto || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"} 
                              alt="" 
                              className="w-10 h-10 rounded-full object-cover border border-[#D62828]/20"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="font-bold text-slate-800">{user.fullName}</p>
                              <p className="text-xs font-mono text-slate-400">{user.mobileNumber}</p>
                            </div>
                          </td>
                          <td className="py-3 px-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                              user.role === UserRole.STATE_COORDINATOR ? 'bg-red-100 text-[#D62828]' :
                              user.role === UserRole.DISTRICT_COORDINATOR ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'
                            }`}>
                              {user.role}
                            </span>
                            <p className="text-xs text-slate-500 mt-0.5 font-semibold flex items-center text-[11px]">
                              <MapPin size={10} className="mr-1 inline text-slate-400" />
                              {user.district} / {user.constituency}
                            </p>
                          </td>
                          <td className="py-3 px-2">
                            <p className="text-xs text-slate-600 font-medium">{user.occupation}</p>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">{user.dob} ({user.gender})</p>
                          </td>
                          <td className="py-3 px-2 text-center">
                            <span className="bg-[#D62828]/10 text-[#D62828] font-bold font-mono px-2 py-1 rounded text-xs select-none">
                              {user.bloodGroup}
                            </span>
                          </td>
                          <td className="py-3 px-2 text-slate-600 font-mono text-xs">
                            {user.role === UserRole.STATE_COORDINATOR ? (
                              <span className="text-slate-400 italic">Exempted</span>
                            ) : (
                              <span className="text-[#28A745] font-bold">₹500 Paid (Renewal ok)</span>
                            )}
                          </td>
                          <td className="py-3 px-2">
                            {isVolunteer ? (
                              <div className="flex flex-col">
                                <span className="text-[#28A745] font-bold text-xs flex items-center">
                                  <CheckCircle size={12} className="mr-1" /> Approved
                                </span>
                                <span className="text-[10px] font-mono text-slate-400">{isVolunteer.points} Points Gained</span>
                              </div>
                            ) : (
                              <button 
                                onClick={() => onApproveVolunteer(user.id)}
                                className="bg-[#121212] hover:bg-[#D62828] text-white font-bold text-[10px] px-2 py-1 rounded transition uppercase tracking-wider"
                              >
                                Approve Volunteer
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Grievances Desk */}
          {activeTab === 'grievances' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-800">PUBLIC GRIEVANCE LOGS</h3>
                  <p className="text-xs text-slate-400">Manage submitted complaints of road conditions, water, power, and welfare needs.</p>
                </div>
                <div className="flex space-x-2">
                  <span className="bg-red-100 text-[#D62828] text-xs font-mono font-bold px-3 py-1 rounded-full">
                    {grievances.filter(g => g.status === 'Submitted').length} New Submission
                  </span>
                  <span className="bg-amber-100 text-amber-700 text-xs font-mono font-bold px-3 py-1 rounded-full">
                    {grievances.filter(g => g.status === 'In Progress').length} In Progress
                  </span>
                </div>
              </div>

              {selectedGrievance && (
                <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-slate-800">
                      Respond to Complaint ID: <span className="text-[#D62828] font-mono">{selectedGrievance.complaintNumber}</span>
                    </h4>
                    <button 
                      onClick={() => setSelectedGrievance(null)}
                      className="text-slate-400 hover:text-slate-600 transition"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  
                  <p className="text-xs text-slate-500 font-semibold italic">"{selectedGrievance.title}"</p>

                  <form onSubmit={handleGrievanceSubmitResponse} className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Set Resolution Status</label>
                        <select 
                          value={grievanceStatusToSet}
                          onChange={(e) => setGrievanceStatusToSet(e.target.value as any)}
                          className="w-full text-xs p-2 rounded border border-slate-200 bg-white"
                        >
                          <option value="Submitted">Submitted (Unresolved)</option>
                          <option value="In Progress">In Progress (Active Work/Gumboots on ground)</option>
                          <option value="Resolved">Resolved (Pristinely solved)</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Official Coordinator Action Response</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="Detail the steps taken by area volunteers, contractors or direct trust fund allocation to address the citizen issues..."
                        value={grievanceReplyText}
                        onChange={(e) => setGrievanceReplyText(e.target.value)}
                        className="w-full text-xs p-3 rounded border border-slate-200 bg-white"
                      ></textarea>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <button 
                        type="button"
                        onClick={() => setSelectedGrievance(null)}
                        className="bg-slate-300 hover:bg-slate-400 text-slate-700 font-bold text-xs py-1.5 px-4 rounded"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="bg-[#D62828] hover:bg-[#121212] text-white font-bold text-xs py-1.5 px-4 rounded transition"
                      >
                        Deploy Operational Response
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Grievances List */}
              <div className="space-y-4">
                {grievances.map((gri) => (
                  <div key={gri.id} className="border border-slate-100 rounded-xl p-4 hover:border-slate-300 transition flex flex-col md:flex-row md:space-x-4">
                    {gri.photoUrl && (
                      <div className="w-full md:w-32 h-24 mb-3 md:mb-0 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200">
                        <img 
                          src={gri.photoUrl} 
                          alt="Grievance Scene" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase mr-3 ${
                            gri.status === 'Submitted' ? 'bg-red-100 text-red-600' :
                            gri.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {gri.status}
                          </span>
                          <span className="font-mono text-xs font-semibold text-slate-500">#{gri.complaintNumber}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">Submitted on: {new Date(gri.createdAt).toLocaleDateString()}</span>
                      </div>

                      <h4 className="font-bold text-slate-800 text-sm">{gri.title}</h4>
                      <p className="text-xs text-slate-600">{gri.description}</p>
                      
                      <div className="bg-slate-50 p-2 rounded text-xs select-none flex justify-between tracking-wide font-mono text-slate-400">
                        <span>Filer: {gri.userName} ({gri.userMobile})</span>
                        <span>Region: {gri.district} / {gri.constituency}</span>
                      </div>

                      {gri.adminResponse ? (
                        <div className="bg-emerald-50/50 border-l-2 border-[#28A745] p-2.5 rounded text-xs mt-2">
                          <p className="font-semibold text-emerald-800">Coordinator Active Action Logging:</p>
                          <p className="text-slate-700 mt-1 italic">"{gri.adminResponse}"</p>
                        </div>
                      ) : (
                        <p className="text-xs text-rose-600 font-bold">* No responding logs submitted yet.</p>
                      )}

                      <div className="pt-2 flex justify-end">
                        <button 
                          onClick={() => {
                            setSelectedGrievance(gri);
                            setGrievanceReplyText(gri.adminResponse || '');
                            setGrievanceStatusToSet(gri.status);
                          }}
                          className="bg-[#121212] hover:bg-[#D62828] text-white font-bold text-xs py-1 px-3 rounded transition flex items-center space-x-1"
                        >
                          <Eye size={12} />
                          <span>Respond & Update</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Push Announcements Form */}
          {activeTab === 'announcements' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2">BROADCAST PUSH ANNOUNCEMENT</h3>
              <p className="text-xs text-slate-400 mb-6">Send urgent news updates or leadership circulars. This displays automatically inside the feed of the mobile application and alerts matching districts.</p>

              {annSuccessMessage && (
                <div className="bg-emerald-50 border border-emerald-200 text-[#28A745] p-3 rounded-lg text-xs font-semibold mb-4">
                  {annSuccessMessage}
                </div>
              )}

              <form onSubmit={handleSendAnnouncement} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Title (English)</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g., Free Mega Medical Camp coming Sunday"
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">தலைப்பு (Tamil)</label>
                    <input 
                      type="text" 
                      placeholder="எ.கா., வருகிற ஞாயிறு இலவச மெகா மருத்துவ முகாம்"
                      value={annTitleTa}
                      onChange={(e) => setAnnTitleTa(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Category Sector</label>
                    <select 
                      value={annCategory}
                      onChange={(e) => setAnnCategory(e.target.value as any)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200 bg-white"
                    >
                      <option value="Welfare">Welfare Activities (நலத்திட்டங்கள்)</option>
                      <option value="Leadership">Leadership Messages (தலைமை உரை)</option>
                      <option value="District">District Specific (மாவட்ட செய்திகள்)</option>
                      <option value="Press">Press Releases (பத்திரிக்கை வினியோகம்)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Target District (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Chennai, Madurai (Leave blank for State wide)"
                      value={annDistrict}
                      onChange={(e) => setAnnDistrict(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Content Body (English)</label>
                    <textarea 
                      required
                      rows={4}
                      placeholder="Describe the announcements, timings, venue details, or guidelines..."
                      value={annContent}
                      onChange={(e) => setAnnContent(e.target.value)}
                      className="w-full text-xs p-3 rounded border border-slate-200"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">செய்தி விவரம் (Tamil)</label>
                    <textarea 
                      rows={4}
                      placeholder="செய்தியின் முழு விவரம், முகவரி, நேரம் மாற்றங்கள் தமிழ் மொழியில் எழுதவும்..."
                      value={annContentTa}
                      onChange={(e) => setAnnContentTa(e.target.value)}
                      className="w-full text-xs p-3 rounded border border-slate-200"
                    ></textarea>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button 
                    type="submit"
                    className="bg-brand-red hover:bg-[#121212] text-white font-bold py-2 px-6 rounded-lg text-xs transition uppercase flex items-center space-x-2"
                  >
                    <Send size={14} />
                    <span>Broadcast Immediate Release</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Welfare Programs (Events) */}
          {activeTab === 'events' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2">SCHEDULE NEW WELFARE PROGRAM</h3>
              <p className="text-xs text-slate-400 mb-6 font-medium">Add Medical Camps, Educational Events, Public Forums, or Blood Drives to the interactive community calendar.</p>

              {evtSuccessMessage && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-lg text-xs font-semibold mb-4">
                  {evtSuccessMessage}
                </div>
              )}

              <form onSubmit={handleCreateEvent} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Event Title (English)</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g., Youth IT Skill Development Seminar"
                      value={evtTitle}
                      onChange={(e) => setEvtTitle(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">நிகழ்ச்சி தலைப்பு (Tamil)</label>
                    <input 
                      type="text" 
                      placeholder="எ.கா., இளைஞர் தகவல் தொழில்நுட்ப பயிற்சி"
                      value={evtTitleTa}
                      onChange={(e) => setEvtTitleTa(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Activity Sector Type</label>
                    <select 
                      value={evtCategory}
                      onChange={(e) => setEvtCategory(e.target.value as any)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200 bg-white"
                    >
                      <option value="Meeting">Public Meeting (மக்கள் சந்திப்பு)</option>
                      <option value="Medical Camp">Medical Camp (இலவச மருத்துவ முகாம்)</option>
                      <option value="Blood Donation">Blood Donation Drive (இரத்த தான முகாம்)</option>
                      <option value="Youth">Youth Program (இளைஞர் பயிற்சி)</option>
                      <option value="Women">Women's Program (மகளிர் மேம்பாடு)</option>
                      <option value="Education">Educational Event (கல்வி உதவித் திட்டம்)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#D62828] mb-1">Event Date (தேதி)</label>
                    <input 
                      type="date" 
                      required
                      value={evtDate}
                      onChange={(e) => setEvtDate(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200 bg-red-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Time Schedule (நேரம்)</label>
                    <input 
                      type="text" 
                      placeholder="e.g., 10:00 AM - 04:00 PM"
                      value={evtTime}
                      onChange={(e) => setEvtTime(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Location Details (English)</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g., Main Hall, Community Centre, Madurai East"
                      value={evtLocation}
                      onChange={(e) => setEvtLocation(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">நடைபெறும் இடம் (Tamil)</label>
                    <input 
                      type="text" 
                      placeholder="எ.கா., சமுதாய கூட திடல், மதுரை கிழக்கு"
                      value={evtLocationTa}
                      onChange={(e) => setEvtLocationTa(e.target.value)}
                      className="w-full text-xs p-2.5 rounded border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Description (English)</label>
                    <textarea 
                      rows={3}
                      placeholder="Instructions, eligibility, required documents for attendance screening..."
                      value={evtDescription}
                      onChange={(e) => setEvtDescription(e.target.value)}
                      className="w-full text-xs p-3 rounded border border-slate-200"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">விளக்கம் (Tamil)</label>
                    <textarea 
                      rows={3}
                      placeholder="பயனாளிகள் என்ன கொண்டு வர வேண்டும் போன்ற விளக்கக்குறிப்புகள்..."
                      value={evtDescriptionTa}
                      onChange={(e) => setEvtDescriptionTa(e.target.value)}
                      className="w-full text-xs p-3 rounded border border-slate-200"
                    ></textarea>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button 
                    type="submit"
                    className="bg-[#121212] hover:bg-[#D62828] text-white font-bold py-2.5 px-6 rounded-lg text-xs transition uppercase"
                  >
                    Deploy New Public Event
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Volunteer Tasks */}
          {activeTab === 'tasks' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800">COORDINATOR VOLUNTEER ASSIGNMENT</h3>
                <p className="text-xs text-slate-400">Deploy ground census activities, welfare camp maintenance, or local support roles. Loyal volunteers register and gain points.</p>
              </div>

              {taskSuccess && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg text-xs font-semibold">
                  {taskSuccess}
                </div>
              )}

              <form onSubmit={handleCreateVolunteerTask} className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 p-4 border border-slate-200 rounded-xl">
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Task Title (English)</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., Road Block Cleaning"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className="w-full text-xs p-2 rounded bg-white border border-slate-200"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Points Value</label>
                  <input 
                    type="number" 
                    required
                    value={taskPoints}
                    onChange={(e) => setTaskPoints(Number(e.target.value))}
                    className="w-full text-xs p-2 rounded bg-white border border-slate-200"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Due Date</label>
                  <input 
                    type="date" 
                    required
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full text-xs p-2 rounded bg-white border border-slate-200"
                  />
                </div>
                <div className="md:col-span-1 flex items-end">
                  <button 
                    type="submit"
                    className="w-full bg-[#D62828] hover:bg-[#121212] text-white font-bold text-xs py-2 px-3 rounded transition uppercase"
                  >
                    Deploy Active Task
                  </button>
                </div>
                <div className="md:col-span-4 mt-2">
                  <textarea 
                    placeholder="Provide specific guidelines, location steps and safety tips for volunteers on the ground..." 
                    value={taskDesc}
                    onChange={(e) => setTaskDesc(e.target.value)}
                    rows={2}
                    className="w-full text-xs p-2.5 rounded bg-white border border-slate-200"
                  ></textarea>
                </div>
              </form>

              {/* Tasks List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Dispatch Log</h4>
                {tasks.map(tsk => (
                  <div key={tsk.id} className="border border-slate-100 rounded-xl p-4 flex items-center justify-between hover:bg-slate-50 transition">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          tsk.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                          tsk.status === 'In Progress' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {tsk.status}
                        </span>
                        <span className="font-semibold text-xs font-mono text-amber-600">★ {tsk.pointsValue} Points Value</span>
                      </div>
                      <h5 className="font-bold text-slate-800 text-sm">{tsk.title}</h5>
                      <p className="text-xs text-slate-500">{tsk.description}</p>
                      {tsk.assignedToName && <p className="text-xs text-[#D62828] font-bold">Assigned To: {tsk.assignedToName}</p>}
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-400 font-mono font-medium">Due: {tsk.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Job Board Listings */}
          {activeTab === 'jobs' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2">EMPLOYMENT DIRECTORY ADMINISTRATOR</h3>
              <p className="text-xs text-slate-400 mb-6">Post accessible vacancies within Tamil Nadu businesses. Allows local un-employed youths to check vacancies and directly apply.</p>

              <form onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const fd = new FormData(form);
                const title = fd.get('title') as string;
                const companyName = fd.get('companyName') as string;
                const category = fd.get('category') as any;
                const location = fd.get('location') as string;
                const salaryRange = fd.get('salaryRange') as string;
                const description = fd.get('description') as string;
                const skillsRequired = (fd.get('skillsRequired') as string).split(',').map(s => s.trim());
                const contactNumber = fd.get('contactNumber') as string;

                if (!title || !companyName) return;

                onAddJob({
                  id: 'job-' + Date.now(),
                  title,
                  companyName,
                  category,
                  location,
                  salaryRange,
                  description,
                  skillsRequired,
                  postedBy: 'SAIDAI IMRAN PUBLIC CONNECT Employment Liaison Cell',
                  contactNumber,
                  createdAt: new Date().toISOString()
                });

                form.reset();
                alert('Job listing published successfully!');
              }} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Job Title</label>
                    <input name="title" required type="text" placeholder="e.g. Graphic Designer / Office Assistant" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Company Name</label>
                    <input name="companyName" required type="text" placeholder="e.g. Chennai Printing Solutions" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Category</label>
                    <select name="category" className="w-full text-xs p-2 rounded border border-slate-200 mt-1 bg-white">
                      <option value="IT">IT & Software</option>
                      <option value="Construction">Construction</option>
                      <option value="Retail">Retail & Supermarkets</option>
                      <option value="Education">Education & Teaching</option>
                      <option value="Driver/Delivery">Driver & Delivery</option>
                      <option value="Hospitality">Hospitality</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Location (District, Town)</label>
                    <input name="location" required type="text" placeholder="Guindy, Chennai" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Salary Range (per month)</label>
                    <input name="salaryRange" required type="text" placeholder="₹15,000 - ₹20,000" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600">Skills Required (Comma separated)</label>
                  <input name="skillsRequired" required type="text" placeholder="Basic Computers, Canva, Photoshop" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Contact Number</label>
                    <input name="contactNumber" required type="text" placeholder="9876543210" className="w-full text-xs p-2 rounded border border-slate-200 mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600">Description</label>
                    <textarea name="description" rows={2} placeholder="Duties, timing requirements, address..." className="w-full text-xs p-2 rounded border border-slate-200 mt-1"></textarea>
                  </div>
                </div>

                <button type="submit" className="bg-[#121212] hover:bg-brand-red text-white py-2 px-6 rounded text-xs font-bold transition uppercase">
                  Publish Job Posting
                </button>
              </form>
            </div>
          )}

          {/* Broadcaster Simulator */}
          {activeTab === 'communications' && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800 mb-2">MASS COMMUNICATION DISPATCHER</h3>
              <p className="text-xs text-slate-400 mb-6 font-medium">Dispatch instant notification bundles, simulated WhatsApp templates, or simulated SMS campaign loops.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Simulator Form */}
                <form onSubmit={handleCommunicationSend} className="md:col-span-2 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Communication Channel</label>
                      <select 
                        value={commChannel}
                        onChange={(e) => setCommChannel(e.target.value as any)}
                        className="w-full text-xs p-2.5 rounded border border-slate-200 bg-white"
                      >
                        <option value="push">Push Notification Pipeline</option>
                        <option value="whatsapp">WhatsApp Template API</option>
                        <option value="sms">Bulk SMS Network Broadcast</option>
                        <option value="email">Email Campaign Server</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Recipient Filters Target</label>
                      <select 
                        value={commTarget}
                        onChange={(e) => setCommTarget(e.target.value as any)}
                        className="w-full text-xs p-2.5 rounded border border-slate-200 bg-white"
                      >
                        <option value="all">All Registered Members ({users.length})</option>
                        <option value="coordinators">Coordinators Only ({users.filter(u=>u.role !== UserRole.MEMBER).length})</option>
                        <option value="volunteers">Approved Volunteers Only ({approvedVolunteers})</option>
                        <option value="district_chennai">Chennai District Residents</option>
                        <option value="district_madurai">Madurai District Residents</option>
                      </select>
                    </div>
                  </div>

                  {commChannel === 'email' && (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">Subject Line</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g., Invitation: Local Development Council meeting next week"
                        value={commSubject}
                        onChange={(e) => setCommSubject(e.target.value)}
                        className="w-full text-xs p-2.5 rounded border border-slate-200"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Message Content</label>
                    <textarea 
                      required
                      rows={5}
                      maxLength={320}
                      placeholder="Type the broadcast letters or alert codes here..."
                      value={commMessage}
                      onChange={(e) => setCommMessage(e.target.value)}
                      className="w-full text-xs p-3 rounded border border-slate-200"
                    ></textarea>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 text-right">Characters left: {320 - commMessage.length}</p>
                  </div>

                  <div className="flex justify-end">
                    <button 
                      type="submit"
                      disabled={commSentStatus}
                      className="bg-[#D62828] hover:bg-[#121212] py-2 px-6 rounded-lg text-white font-bold text-xs uppercase transition disabled:opacity-50"
                    >
                      {commSentStatus ? 'TRANSMITTING CAMPAIGN BUNDLES...' : 'LAUNCH CAMPAIGN BROADCAST'}
                    </button>
                  </div>
                </form>

                {/* Simulated Live preview phone on right side */}
                <div className="bg-[#121212] text-white p-4 rounded-2xl relative overflow-hidden flex flex-col justify-between border-2 border-[#D62828]">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-zinc-800 p-2 rounded text-[10px] font-mono">
                      <span>Live Dispatch Simulator</span>
                      <span className="text-[#FFC107] animate-pulse">● TX READY</span>
                    </div>

                    <div className="space-y-2 mt-4">
                      <span className="text-[11px] font-bold text-yellow-400 font-mono uppercase">
                        [{commChannel.toUpperCase()} PREVIEW]
                      </span>
                      {commSentStatus ? (
                        <div className="space-y-2 animate-bounce bg-zinc-900 p-3 rounded border border-yellow-500/30">
                          <p className="text-xs font-bold text-yellow-400">⚡ Packet Transmit Active...</p>
                          <p className="text-[11px] font-mono text-zinc-300">Sending to target audience...</p>
                        </div>
                      ) : commMessage ? (
                        <div className="bg-zinc-900 p-3 rounded text-xs space-y-1">
                          {commSubject && <p className="font-bold text-zinc-100 font-display">Sub: {commSubject}</p>}
                          <p className="text-zinc-300 italic">"{commMessage}"</p>
                          <p className="text-[9px] text-[#FFC107] font-mono mt-2">&#10003; Target size: {
                            commTarget === 'all' ? users.length : 
                            commTarget === 'coordinators' ? users.filter(u=>u.role !== UserRole.MEMBER).length : 2
                          } units</p>
                        </div>
                      ) : (
                        <p className="text-xs text-zinc-500 italic">Start typing in the form to preview the recipient layout...</p>
                      )}
                    </div>
                  </div>

                  <div className="text-[10px] text-zinc-500 font-mono text-center pt-8">
                    <span>SAIDAI IMRAN PUBLIC CONNECT Telephony Gateway v2.4</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
