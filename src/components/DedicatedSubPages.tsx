import React from 'react';
import {
  ArrowLeft,
  CheckCircle,
  AlertTriangle,
  Droplet,
  Briefcase,
  Building,
  HeartHandshake,
  BookOpen,
  Award,
  QrCode,
  Newspaper,
  Calendar,
  Phone,
  Heart,
  Share2,
  Search,
  Download,
  MapPin,
  Clock,
  Users
} from 'lucide-react';
import {
  UserProfile,
  Announcement,
  EventEntity,
  Grievance,
  BloodDonor,
  Job,
  Business,
  Campaign,
  TrainingCourse
} from '../types';
import { TAMIL_NADU_GEOGRAPHY, VOLUNTEER_LEADERBOARD, INITIAL_COURSES } from '../data';

export type SubPageType = 
  | 'none'
  | 'blood'
  | 'grievance'
  | 'jobs'
  | 'businesses'
  | 'donations'
  | 'training'
  | 'referrals'
  | 'ticket-qr'
  | 'news-detail'
  | 'event-detail';

interface DedicatedSubPagesProps {
  activeSubModal: SubPageType;
  setActiveSubModal: (modal: SubPageType) => void;
  currentUser: UserProfile;
  language: 'en' | 'ta';
  onLanguageToggle: () => void;
  selectedNews: Announcement | null;
  selectedEvent: EventEntity | null;
  setSelectedEvent: (event: EventEntity | null) => void;
  selectedTicketEventId: string | null;
  setSelectedTicketEventId: (id: string | null) => void;
  events: EventEntity[];
  announcements: Announcement[];
  grievances: Grievance[];
  griTitle: string;
  setGriTitle: (val: string) => void;
  griCategory: Grievance['category'];
  setGriCategory: (val: Grievance['category']) => void;
  griPhoto: string;
  setGriPhoto: (val: string) => void;
  griDesc: string;
  setGriDesc: (val: string) => void;
  griSuccess: boolean;
  handleGrievanceSubmit: (e: React.FormEvent) => void;
  bloodDonors: BloodDonor[];
  bloodRegSuccess: boolean;
  selectedBloodGroup: 'A+' | 'B+' | 'O+' | 'AB+' | 'A-' | 'B-' | 'O-' | 'AB-';
  setSelectedBloodGroup: (grp: 'A+' | 'B+' | 'O+' | 'AB+' | 'A-' | 'B-' | 'O-' | 'AB-') => void;
  selectedBloodDistrict: string;
  setSelectedBloodDistrict: (dist: string) => void;
  handleAddBloodDonorSelf: () => void;
  jobs: Job[];
  selectedJobCategory: string;
  setSelectedJobCategory: (cat: string) => void;
  businesses: Business[];
  bizSearch: string;
  setBizSearch: (search: string) => void;
  featuredFilter: boolean;
  setFeaturedFilter: React.Dispatch<React.SetStateAction<boolean>>;
  campaigns: Campaign[];
  selectedCampaignId: string;
  setSelectedCampaignId: (id: string) => void;
  selectedCampaignTitle: string;
  setSelectedCampaignTitle: (title: string) => void;
  donationAmount: number;
  setDonationAmount: (amount: number) => void;
  donationSuccess: boolean;
  handleMakeDonation: (amt: number) => void;
}

export const DedicatedSubPages: React.FC<DedicatedSubPagesProps> = ({
  activeSubModal,
  setActiveSubModal,
  currentUser,
  language,
  onLanguageToggle,
  selectedNews,
  selectedEvent,
  selectedTicketEventId,
  setSelectedTicketEventId,
  events,
  announcements,
  grievances,
  griTitle,
  setGriTitle,
  griCategory,
  setGriCategory,
  griPhoto,
  setGriPhoto,
  griDesc,
  setGriDesc,
  griSuccess,
  handleGrievanceSubmit,
  bloodDonors,
  bloodRegSuccess,
  selectedBloodGroup,
  setSelectedBloodGroup,
  selectedBloodDistrict,
  setSelectedBloodDistrict,
  handleAddBloodDonorSelf,
  jobs,
  selectedJobCategory,
  setSelectedJobCategory,
  businesses,
  bizSearch,
  setBizSearch,
  featuredFilter,
  setFeaturedFilter,
  campaigns,
  selectedCampaignId,
  setSelectedCampaignId,
  donationAmount,
  setDonationAmount,
  donationSuccess,
  handleMakeDonation,
}) => {
  if (activeSubModal === 'none') return null;

  // Title generator helper based on current active sub-page
  const getPageMeta = () => {
    switch (activeSubModal) {
      case 'blood':
        return {
          title: language === 'en' ? 'Blood Donation Directory' : 'இரத்த தான அடைவு',
          icon: <Droplet className="text-red-500 fill-red-500 mr-2 shrink-0" size={18} />,
        };
      case 'grievance':
        return {
          title: language === 'en' ? 'Regional Grievance Box' : 'மண்டல குறைதீர்ப்பு மையம்',
          icon: <AlertTriangle className="text-amber-500 mr-2 shrink-0" size={18} />,
        };
      case 'jobs':
        return {
          title: language === 'en' ? 'Youth Employment Liaison' : 'இளைஞர் வேலைவாய்ப்பு மையம்',
          icon: <Briefcase className="text-indigo-500 mr-2 shrink-0" size={18} />,
        };
      case 'businesses':
        return {
          title: language === 'en' ? 'Business & Crafts Registry' : 'வணிக & தொழில் பதிவேடு',
          icon: <Building className="text-amber-500 mr-2 shrink-0" size={18} />,
        };
      case 'donations':
        return {
          title: language === 'en' ? 'Welfare Trust Campaigns' : 'நல அறக்கட்டளை நிதி',
          icon: <HeartHandshake className="text-rose-500 mr-2 shrink-0" size={18} />,
        };
      case 'training':
        return {
          title: language === 'en' ? 'Scholarships & Career Academy' : 'கல்வி உதவி & பயிற்சி மையம்',
          icon: <BookOpen className="text-emerald-500 mr-2 shrink-0" size={18} />,
        };
      case 'referrals':
        return {
          title: language === 'en' ? 'Referral & Volunteer Hub' : 'அழைப்பு & தொண்டர் மையம்',
          icon: <Award className="text-violet-500 mr-2 shrink-0" size={18} />,
        };
      case 'ticket-qr':
        return {
          title: language === 'en' ? 'Event Attendance Token' : 'நிகழ்ச்சி வருகை சீட்டு',
          icon: <QrCode className="text-[#FFC107] mr-2 shrink-0" size={18} />,
        };
      case 'news-detail':
        return {
          title: language === 'en' ? 'Announcement Details' : 'அறிவிப்பு விவரங்கள்',
          icon: <Newspaper className="text-brand-red mr-2 shrink-0" size={18} />,
        };
      case 'event-detail':
        return {
          title: language === 'en' ? 'Event Program Details' : 'நிகழ்ச்சி திட்ட விவரங்கள்',
          icon: <Calendar className="text-brand-red mr-2 shrink-0" size={18} />,
        };
      default:
        return {
          title: 'Dedicated Feature Page',
          icon: <AlertTriangle className="text-brand-red mr-2 shrink-0" size={18} />,
        };
    }
  };

  const pageMeta = getPageMeta();

  return (
    <div className="bg-[#F8F9FA] w-full h-full flex flex-col justify-between relative overflow-hidden font-sans select-none">
      {/* 1. DEDICATED FULL-SCREEN APP BAR */}
      <header className="bg-[#121212] text-white py-3.5 px-4 flex items-center justify-between border-b border-white/10 select-none z-20 shrink-0 shadow-md">
        <div className="flex items-center space-x-3 min-w-0">
          <button 
            type="button"
            onClick={() => setActiveSubModal('none')}
            className="w-8 h-8 rounded-full bg-zinc-800 hover:bg-[#D62828] text-white flex items-center justify-center transition cursor-pointer shrink-0 shadow-sm"
            aria-label="Back"
          >
            <ArrowLeft size={16} />
          </button>
          
          <div className="min-w-0">
            <h1 className="text-white font-black text-xs leading-none tracking-tight uppercase flex items-center truncate">
              {pageMeta.icon}
              <span className="truncate">{pageMeta.title}</span>
            </h1>
            <p className="text-[#FFC107] text-[8px] font-bold tracking-widest uppercase mt-0.5">
              SAIDAI IMRAN PUBLIC CONNECT
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <div className="flex bg-zinc-950 border border-zinc-800 p-0.5 rounded-lg">
            <button 
              type="button"
              onClick={() => language !== 'en' && onLanguageToggle()}
              className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md transition ${language === 'en' ? 'bg-[#D62828] text-white' : 'text-zinc-500'}`}
            >
              EN
            </button>
            <button 
              type="button"
              onClick={() => language !== 'ta' && onLanguageToggle()}
              className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md transition ${language === 'ta' ? 'bg-[#D62828] text-white' : 'text-zinc-500'}`}
            >
              தமிழ்
            </button>
          </div>
        </div>
      </header>

      {/* 2. DEDICATED FULL-SCREEN SCROLLABLE PAGE BODY */}
      <main className="flex-1 overflow-y-auto no-scrollbar bg-[#F8F9FA] p-4 space-y-4 font-medium text-slate-800">
        
        {/* ======================================================== */}
        {/* DEDICATED PAGE: 1. REGIONAL GRIEVANCE PORTAL */}
        {/* ======================================================== */}
        {activeSubModal === 'grievance' && (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wide">
                      {language === 'en' ? 'Civic Grievance & Public Redressal' : 'குடிமக்கள் குறைதீர்ப்பு மனு'}
                    </h3>
                    <p className="text-[9px] text-slate-400 font-mono">
                      {language === 'en' ? 'Direct monitoring by Saidai Imran public welfare cell' : 'சைதை இம்ரான் மக்கள் நலப்பிரிவு நேரடி கண்காணிப்பு'}
                    </p>
                  </div>
                </div>
              </div>

              {griSuccess ? (
                <div className="text-center p-6 space-y-2.5 bg-emerald-50/50 rounded-xl border border-emerald-100">
                  <div className="bg-[#28A745]/15 text-[#28A745] h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-2 select-none">
                    <CheckCircle size={28} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-xs uppercase">GRIEVANCE RECORD GENERATED SUCCESSFULLY!</h4>
                  <p className="text-[10px] text-slate-500 font-mono max-w-xs mx-auto">
                    Assigned automatic complaint index ticket key. Ward coordinator tracking live.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveSubModal('none')}
                    className="mt-3 bg-[#121212] hover:bg-[#D62828] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition"
                  >
                    Done & Return
                  </button>
                </div>
              ) : (
                <form onSubmit={handleGrievanceSubmit} className="space-y-3 text-xs text-slate-700">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {language === 'en' ? 'Complaint Title' : 'மனுவின் தலைப்பு'}
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Broken septic leak near primary school" 
                      value={griTitle}
                      onChange={(e) => setGriTitle(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {language === 'en' ? 'Category Sector' : 'துறை / பிரிவு'}
                      </label>
                      <select 
                        value={griCategory}
                        onChange={(e) => setGriCategory(e.target.value as any)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                      >
                        <option value="Road">Road Condition (சாலைகள்)</option>
                        <option value="Water">Water Issues (குடிநீர்)</option>
                        <option value="Government Services">Government Services (அரசு சேவைகள்)</option>
                        <option value="Welfare Request">Welfare Benefit request (நலத்திட்ட உதவி)</option>
                        <option value="Suggestion">Voluntary Suggestion (ஆலோசனைகள்)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {language === 'en' ? 'Attach Photo Scene' : 'புகைப்படம் இணைக்க'}
                      </label>
                      <select 
                        value={griPhoto}
                        onChange={(e) => setGriPhoto(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                      >
                        <option value="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=500">Pothole Block (சாலை பள்ளம்)</option>
                        <option value="https://images.unsplash.com/photo-1588615419957-bfcca82edba1?w=500">Broken Water Valve (தண்ணீர் குழாய்)</option>
                        <option value="https://images.unsplash.com/photo-1517404212728-19d709228516?w=500">Trash pile up (குப்பை குவியல்)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                      {language === 'en' ? 'Detailed Description of Hazard' : 'முழு விவரம்'}
                    </label>
                    <textarea 
                      rows={4} 
                      required
                      placeholder="Please specify address markers, local hazards, and immediate risks to citizens/seniors..." 
                      value={griDesc}
                      onChange={(e) => setGriDesc(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                    ></textarea>
                  </div>

                  <div className="bg-[#D62828]/5 border-l-2 border-brand-red p-2.5 rounded-xl text-[9px] font-mono leading-relaxed text-slate-500">
                    <span>* Notice: GPS coordinates matching your district ({currentUser.district}) will be logged with this request to deter frivolous filing.</span>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#D62828] hover:bg-[#121212] py-2.5 rounded-xl text-white font-extrabold uppercase tracking-wider text-xs transition cursor-pointer shadow-sm"
                  >
                    Deploy Grievance Pipeline
                  </button>
                </form>
              )}
            </div>

            {/* Recent Grievances List */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                {language === 'en' ? 'YOUR RECENT FILED GRIEVANCES' : 'உங்கள் முந்தைய மனுக்கள்'}
              </h4>
              
              {grievances.filter(g => g.userId === currentUser.id).length === 0 ? (
                <p className="text-[10px] text-slate-400 italic py-2">No grievances filed by your account yet.</p>
              ) : (
                <div className="space-y-2">
                  {grievances.filter(g => g.userId === currentUser.id).map(g => (
                    <div key={g.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200/70 text-[10px] space-y-1.5">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-[#D62828]">{g.complaintNumber}</span>
                        <span className="bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded uppercase">{g.status}</span>
                      </div>
                      <p className="font-bold text-slate-800 text-xs leading-tight">{g.title}</p>
                      <p className="text-[9px] text-slate-500 font-mono">Date: {g.createdAt} • Category: {g.category}</p>
                      {g.adminResponse && (
                        <p className="text-emerald-700 bg-emerald-50 p-2 rounded-lg italic leading-relaxed text-[9px] border border-emerald-100">
                          <strong>Action log:</strong> "{g.adminResponse}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 2. EMERGENCY BLOOD DONATION DIRECTORY */}
        {/* ======================================================== */}
        {activeSubModal === 'blood' && (
          <div className="space-y-4">
            {/* Register yourself block */}
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100 space-y-2.5 shadow-xs">
              <div className="flex items-center space-x-2">
                <Droplet className="text-red-600 fill-red-600 animate-pulse shrink-0" size={20} />
                <h4 className="font-extrabold text-red-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Statewide Blood Helpline Network' : 'இரத்த தான அவசர உதவி கட்டமைப்பு'}
                </h4>
              </div>
              <p className="text-[10px] text-red-900 leading-relaxed font-sans">
                Are you willing to save lives during medical emergencies? Register your blood type in the regional independent network directory.
              </p>
              
              {bloodRegSuccess ? (
                <p className="text-xs text-green-700 font-extrabold flex items-center">
                  <CheckCircle size={14} className="mr-1 text-green-600" /> Registered live in regional blood bank directory!
                </p>
              ) : (
                <button 
                  onClick={handleAddBloodDonorSelf}
                  className="bg-[#D62828] text-white font-bold text-[9px] uppercase px-4 py-2 rounded-xl transition hover:bg-zinc-950 cursor-pointer shadow-xs"
                >
                  List My Profile as Available
                </button>
              )}
            </div>

            {/* Filter controls */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                {language === 'en' ? 'FILTER DONOR SEARCH' : 'இரத்த வகை மற்றும் மாவட்டம்'}
              </h4>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest font-mono">Needed Blood Type</label>
                  <select 
                    value={selectedBloodGroup} 
                    onChange={(e) => setSelectedBloodGroup(e.target.value as any)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                  >
                    <option value="A+">A+</option>
                    <option value="B+">B+</option>
                    <option value="O+">O+</option>
                    <option value="AB+">AB+</option>
                    <option value="A-">A-</option>
                    <option value="B-">B-</option>
                    <option value="O-">O-</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest font-mono">Region District</label>
                  <select 
                    value={selectedBloodDistrict} 
                    onChange={(e) => setSelectedBloodDistrict(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 mt-1 bg-white focus:outline-none focus:border-brand-red"
                  >
                    {TAMIL_NADU_GEOGRAPHY.map(g => (
                      <option key={g.id} value={g.name}>{g.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Available matching donors list */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                AVAILABLE MATCHING DONORS ({selectedBloodGroup} in {selectedBloodDistrict})
              </h4>
              
              {(() => {
                const results = bloodDonors.filter(d => d.bloodGroup === selectedBloodGroup && d.district === selectedBloodDistrict);
                if (results.length === 0) {
                  return (
                    <div className="bg-slate-50 p-6 border border-dashed border-slate-200 rounded-xl text-center select-none text-[10px] text-slate-400">
                      No matching available donors found in {selectedBloodDistrict} for {selectedBloodGroup} currently. Try selecting another district or blood group.
                    </div>
                  );
                }
                return (
                  <div className="space-y-2">
                    {results.map(don => (
                      <div key={don.id} className="bg-slate-50/70 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between">
                        <div className="space-y-0.5">
                          <h5 className="font-bold text-slate-800 text-xs flex items-center">{don.fullName}</h5>
                          <p className="text-[9px] font-mono text-slate-400">Region: {don.district} • Gained status: Active</p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="bg-brand-red text-white font-mono font-bold text-[10px] h-7 px-2 rounded-lg flex items-center justify-center shadow-xs">
                            {don.bloodGroup}
                          </span>
                          
                          <a 
                            href={`tel:${don.mobileNumber}`} 
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Calling Registered Emergency Donor ${don.fullName} at +91 ${don.mobileNumber}`);
                            }}
                            className="bg-[#121212] text-white p-2 rounded-xl transition hover:bg-[#28A745] flex items-center justify-center cursor-pointer shadow-xs"
                            title="Call Donor"
                          >
                            <Phone size={14} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 3. YOUTH EMPLOYMENT LIAISON DIRECTORY */}
        {/* ======================================================== */}
        {activeSubModal === 'jobs' && (
          <div className="space-y-4">
            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 space-y-2 shadow-xs">
              <div className="flex items-center space-x-2">
                <Briefcase className="text-indigo-600 shrink-0" size={20} />
                <h4 className="font-extrabold text-indigo-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Direct Youth Employment Network' : 'இளைஞர் வேலைவாய்ப்பு நேரடி பிரிவு'}
                </h4>
              </div>
              <p className="text-[10px] text-indigo-800 leading-relaxed font-sans">
                Connecting local youth directly with verified recruiters, drivers, IT teams, and retail businesses without agent commission fees.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex space-x-1.5 overflow-x-auto no-scrollbar py-0.5">
                {['All', 'IT', 'Retail', 'Driver/Delivery', 'Services'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedJobCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-[9px] font-bold shrink-0 transition cursor-pointer ${
                      selectedJobCategory === cat ? 'bg-indigo-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Jobs list */}
            <div className="space-y-3">
              {(() => {
                const results = selectedJobCategory === 'All' ? jobs : jobs.filter(j => j.category === selectedJobCategory);
                if (results.length === 0) {
                  return (
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-[10px] text-slate-400">
                      No active vacancies listed in this category currently.
                    </div>
                  );
                }
                return results.map(jb => (
                  <div key={jb.id} className="bg-white border border-slate-200/80 p-4 rounded-2xl space-y-2.5 shadow-xs text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-extrabold text-slate-800 text-xs leading-tight">{jb.title}</h5>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5">{jb.companyName}</p>
                      </div>
                      <span className="bg-indigo-50 text-indigo-600 text-[9px] font-bold uppercase py-1 px-2.5 rounded-lg font-mono border border-indigo-100">
                        {jb.salaryRange}
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-600 leading-normal">{jb.description}</p>

                    <div className="flex flex-wrap gap-1">
                      {jb.skillsRequired.map((sk, idx) => (
                        <span key={idx} className="bg-slate-50 border border-slate-200 text-[8px] font-mono text-slate-600 py-0.5 px-2 rounded-md">
                          {sk}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-dashed border-slate-200 pt-2.5 flex justify-between items-center mt-2 font-mono text-[9px]">
                      <span className="text-slate-400">Liaison: {jb.postedBy}</span>
                      <button 
                        onClick={() => alert(`Application sent successfully for ${jb.title} at ${jb.companyName}! Employer will contact your registered mobile +91 ${currentUser.mobileNumber}`)}
                        className="bg-indigo-600 hover:bg-slate-900 text-white font-extrabold py-1.5 px-3.5 rounded-xl uppercase tracking-wider transition text-[9px] cursor-pointer shadow-xs"
                      >
                        Apply Instantly
                      </button>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 4. BUSINESS & CRAFTS REGISTRY */}
        {/* ======================================================== */}
        {activeSubModal === 'businesses' && (
          <div className="space-y-4">
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 space-y-2 shadow-xs">
              <div className="flex items-center space-x-2">
                <Building className="text-amber-600 shrink-0" size={20} />
                <h4 className="font-extrabold text-amber-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Local Businesses & Artisans Guild' : 'உள்ளூர் வணிகர்கள் & கைவினைஞர்கள் பதிவேடு'}
                </h4>
              </div>
              <p className="text-[10px] text-amber-800 leading-tight">
                Support local cottage units, weavers, and merchants. Promoting direct community transactions bypasses middleman costs.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs flex space-x-2">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  placeholder="Search business name or products..." 
                  value={bizSearch}
                  onChange={(e) => setBizSearch(e.target.value)}
                  className="w-full text-xs p-2.5 pl-8 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:border-amber-500"
                />
                <Search size={14} className="absolute left-2.5 top-3.5 text-slate-400" />
              </div>
              <button 
                onClick={() => setFeaturedFilter(f => !f)}
                className={`px-3.5 py-1 rounded-xl text-[9px] font-bold cursor-pointer transition ${featuredFilter ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}
              >
                ★ Featured
              </button>
            </div>

            {/* Businesses List */}
            <div className="space-y-3">
              {(() => {
                let filtered = businesses;
                if (bizSearch) {
                  filtered = filtered.filter(b => b.businessName.toLowerCase().includes(bizSearch.toLowerCase()) || b.description.toLowerCase().includes(bizSearch.toLowerCase()));
                }
                if (featuredFilter) {
                  filtered = filtered.filter(b => b.isFeatured);
                }

                if (filtered.length === 0) {
                  return (
                    <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-[10px] text-slate-400">
                      No businesses match the search criteria.
                    </div>
                  );
                }

                return filtered.map(b => (
                  <div key={b.id} className="bg-white border border-slate-200/80 p-3.5 rounded-2xl flex space-x-3.5 hover:border-slate-300 transition text-xs shadow-xs">
                    {b.logoUrl && (
                      <img 
                        src={b.logoUrl} 
                        alt="Logo" 
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-100"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center leading-none">
                        <span className="font-extrabold text-slate-800 text-xs">{b.businessName}</span>
                        {b.isFeatured && <span className="text-[8px] bg-amber-100 text-amber-800 font-extrabold uppercase px-1.5 py-0.5 rounded">★ Featured</span>}
                      </div>
                      <p className="text-[10px] text-zinc-500">{b.category} • Location: {b.address}</p>
                      <p className="text-[10px] text-slate-600 font-sans italic">"{b.description}"</p>
                      
                      <div className="flex justify-between items-center pt-1.5 font-mono text-[9px] border-t border-slate-100">
                        <span className="text-slate-400">Owner: {b.ownerName}</span>
                        <a 
                          href={`tel:${b.contactNumber}`} 
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`Contacting Business Owner ${b.ownerName} at +91 ${b.contactNumber}`);
                          }}
                          className="bg-[#121212] hover:bg-[#D62828] text-white font-bold font-mono px-3 py-1 rounded-lg transition"
                        >
                          Call Owner
                        </a>
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 5. WELFARE TRUST CAMPAIGNS & DONATIONS */}
        {/* ======================================================== */}
        {activeSubModal === 'donations' && (
          <div className="space-y-4">
            <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100 space-y-2 shadow-xs">
              <div className="flex items-center space-x-2">
                <HeartHandshake className="text-rose-600 shrink-0" size={20} />
                <h4 className="font-extrabold text-rose-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Direct Welfare Scholarship & Relief Trust' : 'மக்கள் நல கல்வி உதவி & நிவாரண அறக்கட்டளை'}
                </h4>
              </div>
              <p className="text-[10px] text-rose-800 leading-normal">
                Support localized, vetted campaigns directly tracked and audited on-platform. 100% of proceeds reach target beneficiaries.
              </p>
            </div>

            {donationSuccess ? (
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 text-center space-y-3 shadow-xs">
                <div className="bg-[#28A745]/15 text-[#28A745] h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart size={24} className="fill-[#28A745]" />
                </div>
                <h4 className="font-bold text-slate-800 text-xs uppercase">OFFICIAL DEPOSIT TRANSFERRED!</h4>
                <p className="text-[10px] text-slate-500 font-mono max-w-xs mx-auto">
                  Your transaction of ₹{donationAmount} finalized securely. Receipts generated for Tax Exemption certificates.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveSubModal('none')}
                  className="mt-3 bg-[#121212] hover:bg-[#D62828] text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Done & Return
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Campaigns List */}
                <div className="space-y-3">
                  {campaigns.map(camp => (
                    <button
                      key={camp.id}
                      onClick={() => {
                        setSelectedCampaignId(camp.id);
                        setSelectedCampaignTitle(camp.title);
                      }}
                      className={`w-full text-left p-4 rounded-2xl border transition block space-y-2 bg-white cursor-pointer shadow-xs ${
                        selectedCampaignId === camp.id ? 'border-[#D62828] ring-2 ring-red-100' : 'border-slate-200/80 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <h5 className="font-bold text-slate-800 text-xs leading-tight">
                          {language === 'en' ? camp.title : camp.titleTa}
                        </h5>
                        {selectedCampaignId === camp.id && (
                          <span className="bg-brand-red text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase">Selected</span>
                        )}
                      </div>
                      
                      <div className="space-y-1.5 font-mono text-[9px]">
                        <div className="flex justify-between text-slate-500">
                          <span>Target: ₹{camp.targetAmount.toLocaleString()}</span>
                          <span className="font-bold text-[#D62828]">{Math.floor((camp.raisedAmount / camp.targetAmount) * 100)}% Raised</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-[#D62828] h-full transition-all" style={{ width: `${Math.floor((camp.raisedAmount / camp.targetAmount) * 100)}%` }}></div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedCampaignId && (
                  <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
                    <p className="font-bold text-slate-700 text-[10px] uppercase font-mono">Select Donation Amount</p>
                    <div className="grid grid-cols-4 gap-2">
                      {[100, 500, 1000, 5000].map(amt => (
                        <button
                          key={amt}
                          onClick={() => setDonationAmount(amt)}
                          className={`py-2 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                            donationAmount === amt ? 'bg-[#121212] text-[#FFC107] shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleMakeDonation(donationAmount)}
                      className="w-full bg-[#D62828] hover:bg-slate-900 py-3 rounded-xl text-white font-extrabold text-xs uppercase tracking-wider mt-2 transition cursor-pointer shadow-xs"
                    >
                      Process UPI Welfare Transfer
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 6. SCHOLARSHIPS & CAREER ACADEMY */}
        {/* ======================================================== */}
        {activeSubModal === 'training' && (
          <div className="space-y-4">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 space-y-2 shadow-xs">
              <div className="flex items-center space-x-2">
                <BookOpen className="text-emerald-600 shrink-0" size={20} />
                <h4 className="font-extrabold text-emerald-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Saidai Imran Educational Guidance Cell' : 'கல்வி வழிகாட்டல் & இலவச பயிற்சி பட்டறை'}
                </h4>
              </div>
              <p className="text-[10px] text-emerald-800 leading-normal">
                Access free career seminars, language courses, and trust-funded high-school/college scholarships aimed at poverty alleviation.
              </p>
            </div>

            <div className="space-y-3">
              {INITIAL_COURSES.map(course => (
                <div key={course.id} className="bg-white border border-slate-200/80 p-4 rounded-2xl space-y-2.5 shadow-xs text-xs">
                  <div className="flex justify-between items-start">
                    <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                      {course.type}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400">{course.duration}</span>
                  </div>

                  <h5 className="font-extrabold text-slate-800 text-xs leading-tight">
                    {language === 'en' ? course.title : course.titleTa}
                  </h5>

                  <p className="text-[10px] text-slate-600 leading-relaxed font-sans">{course.description}</p>
                  
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-200/60 text-[9px] font-mono text-slate-500 space-y-0.5">
                    <p><strong>Eligibility:</strong> {course.eligibility}</p>
                    <p><strong>Provider:</strong> {course.provider}</p>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button 
                      onClick={() => alert(`Registration to course: "${course.title}" completed. Details sent to registered email!`)}
                      className="bg-emerald-700 hover:bg-slate-900 text-white font-extrabold py-2 px-4 rounded-xl uppercase text-[9px] tracking-wider transition cursor-pointer shadow-xs"
                    >
                      Register Live
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 7. REFERRAL INVITE & VOLUNTEER HUB */}
        {/* ======================================================== */}
        {activeSubModal === 'referrals' && (
          <div className="space-y-4">
            <div className="text-center space-y-3 p-4 bg-violet-50 rounded-2xl border border-violet-100 shadow-xs select-none">
              <div className="flex items-center justify-center space-x-2">
                <Award className="text-violet-600" size={20} />
                <h4 className="font-extrabold text-violet-900 text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Volunteer Referral & Merits Network' : 'தொண்டர் அழைப்பு & நற்பணி புள்ளிகள்'}
                </h4>
              </div>
              <p className="text-[10px] text-violet-950 leading-relaxed">
                Invite friends and neighbors in your ward. Help expand the volunteer network to earn recognition badges and points on the statewide leaderboard!
              </p>

              <div className="py-2">
                <span className="text-[8px] text-slate-400 uppercase font-mono block">YOUR EXCLUSIVE REFERRAL KEY</span>
                <div className="bg-[#121212] tracking-widest text-[#FFC107] font-mono text-sm py-2.5 px-6 rounded-xl font-black inline-block mt-1 shadow-sm">
                  {currentUser.referralCode || "REG99X"}
                </div>
              </div>

              <button 
                onClick={() => {
                  navigator.clipboard?.writeText?.(`Join SAIDAI IMRAN PUBLIC CONNECT with my code: ${currentUser.referralCode || 'REG99X'}`);
                  alert('Referral Invite link copied to clipboard!');
                }}
                className="bg-violet-700 hover:bg-slate-900 text-white font-extrabold text-[9px] uppercase px-5 py-2.5 rounded-xl transition cursor-pointer shadow-xs"
              >
                Copy Invite Link
              </button>
            </div>

            {/* Volunteer Leaderboard */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-3 select-none">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                STATEWIDE VOLUNTEER LEADERBOARD
              </h4>
              
              <div className="space-y-2">
                {VOLUNTEER_LEADERBOARD.map((usr, idx) => (
                  <div key={idx} className="bg-slate-50/70 p-3 rounded-xl border border-slate-200/70 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <span className={`font-mono font-black text-xs w-4 ${idx === 0 ? 'text-[#FFC107]' : 'text-slate-400'}`}>#{idx + 1}</span>
                      <img src={usr.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-slate-200" />
                      <div>
                        <p className="font-bold text-slate-800 leading-none">{usr.name}</p>
                        <p className="text-[8px] text-slate-400 mt-0.5">{usr.district} • {usr.tasksCount} Tasks</p>
                      </div>
                    </div>

                    <span className="font-mono font-bold text-[#28A745] text-xs">+{usr.points} ★ Points</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 8. EVENT ATTENDANCE TOKEN PASS */}
        {/* ======================================================== */}
        {activeSubModal === 'ticket-qr' && (
          <div className="space-y-4">
            {(() => {
              const matchedEvt = events.find(e => e.id === selectedTicketEventId) || events[0];
              if (!matchedEvt) return null;
              return (
                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 text-center space-y-4 shadow-xs">
                  <div className="space-y-1 border-b border-slate-100 pb-3">
                    <span className="bg-zinc-900 text-[#FFC107] text-[8px] font-bold uppercase px-2.5 py-0.5 rounded-full font-mono">
                      Official Entry Pass
                    </span>
                    <h4 className="font-extrabold text-slate-800 text-sm mt-1">
                      {language === 'en' ? matchedEvt.title : matchedEvt.titleTa}
                    </h4>
                    <p className="text-[10px] text-[#D62828] font-bold font-mono">
                      Date: {matchedEvt.date} • {matchedEvt.time}
                    </p>
                    <p className="text-[10px] text-slate-500 flex items-center justify-center mt-1">
                      <MapPin size={12} className="mr-1 text-slate-400" /> {matchedEvt.location}
                    </p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-3xl inline-block border-2 border-brand-red select-none shadow-xs">
                    <QrCode size={160} className="text-zinc-950 mx-auto" />
                    <p className="text-[9px] font-mono mt-3 text-slate-500">
                      TOKEN / SURVEY KEY: {matchedEvt.qrCodeSurvey}
                    </p>
                  </div>

                  <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed">
                    Present this digital QR token at the entry registration desk for instant digital attendance check-in.
                  </p>

                  <button 
                    onClick={() => {
                      alert('Pass Ticket PNG saved to local photos storage successfully!');
                      setActiveSubModal('none');
                    }}
                    className="w-full bg-[#121212] hover:bg-brand-red py-3 text-white font-bold uppercase text-[9px] tracking-wider rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                  >
                    <Download size={14} />
                    <span>Save Ticket Receipt To Device</span>
                  </button>
                </div>
              );
            })()}
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 9. NEWS & ANNOUNCEMENT DETAILS */}
        {/* ======================================================== */}
        {activeSubModal === 'news-detail' && (
          <div className="space-y-4">
            {(() => {
              const newsItem = selectedNews || announcements[0];
              if (!newsItem) return null;
              return (
                <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs space-y-4 pb-4">
                  {newsItem.imageUrl && (
                    <img 
                      src={newsItem.imageUrl} 
                      alt="" 
                      className="w-full h-48 object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  )}

                  <div className="px-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-brand-red text-white text-[8px] font-bold uppercase px-2 py-0.5 rounded-full font-mono">
                        {newsItem.category}
                      </span>
                      <span className="text-[9px] font-mono text-slate-400">
                        {newsItem.createdAt || '2026-06-15'}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug">
                      {language === 'en' ? newsItem.title : newsItem.titleTa}
                    </h3>

                    <div className="text-slate-700 text-xs leading-relaxed space-y-2 border-t border-slate-100 pt-3">
                      <p>{language === 'en' ? newsItem.content : newsItem.contentTa}</p>
                    </div>

                    <div className="pt-2 flex space-x-2">
                      <button 
                        onClick={() => {
                          if (navigator.share) {
                            navigator.share({ title: newsItem.title, text: newsItem.content });
                          } else {
                            navigator.clipboard?.writeText?.(`${newsItem.title} - Saidai Imran Public Connect`);
                            alert('Announcement link copied to clipboard!');
                          }
                        }}
                        className="flex-1 bg-[#121212] hover:bg-[#D62828] text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                      >
                        <Share2 size={14} />
                        <span>Share Announcement</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ======================================================== */}
        {/* DEDICATED PAGE: 10. EVENT PROGRAM DETAILS & REGISTRATION */}
        {/* ======================================================== */}
        {activeSubModal === 'event-detail' && (
          <div className="space-y-4">
            {(() => {
              const evtItem = selectedEvent || events[0];
              if (!evtItem) return null;
              return (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs space-y-4">
                  <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                    <div className="space-y-1">
                      <span className="bg-[#FFC107] text-zinc-950 text-[8px] font-black uppercase px-2 py-0.5 rounded-full font-mono">
                        {evtItem.category}
                      </span>
                      <h3 className="font-extrabold text-slate-900 text-sm leading-snug pt-1">
                        {language === 'en' ? evtItem.title : evtItem.titleTa}
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl text-[10px] font-mono border border-slate-100">
                    <div className="flex items-center space-x-1.5 text-slate-600">
                      <Calendar size={14} className="text-brand-red" />
                      <span>{evtItem.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 text-slate-600">
                      <Clock size={14} className="text-brand-red" />
                      <span>{evtItem.time}</span>
                    </div>
                    <div className="col-span-2 flex items-center space-x-1.5 text-slate-600 pt-1 border-t border-slate-200/50">
                      <MapPin size={14} className="text-brand-red shrink-0" />
                      <span className="truncate">{evtItem.location}</span>
                    </div>
                  </div>

                  <div className="text-slate-700 text-xs leading-relaxed space-y-2">
                    <h5 className="font-bold text-slate-900 text-xs uppercase font-mono text-[10px] text-slate-400 tracking-wider">
                      Event Summary & Program Agenda
                    </h5>
                    <p>{language === 'en' ? evtItem.description : evtItem.descriptionTa}</p>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-xl flex items-center justify-between text-[10px] font-mono border border-slate-100">
                    <span className="text-slate-500 flex items-center">
                      <Users size={12} className="mr-1 text-slate-400" /> Registered Citizens
                    </span>
                    <span className="font-bold text-slate-800">{evtItem.registeredCount} Enrolled</span>
                  </div>

                  <div className="pt-2 space-y-2">
                    <button 
                      onClick={() => {
                        setSelectedTicketEventId(evtItem.id);
                        setActiveSubModal('ticket-qr');
                      }}
                      className="w-full bg-[#D62828] hover:bg-[#121212] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center space-x-1.5 cursor-pointer shadow-xs"
                    >
                      <QrCode size={14} />
                      <span>View Attendance Pass QR</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* 3. UNIVERSAL BOTTOM RETURN BUTTON */}
        <div className="pt-2 pb-4">
          <button 
            type="button" 
            onClick={() => setActiveSubModal('none')}
            className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center space-x-2 cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{language === 'en' ? 'Return to Home / Portal' : 'முகப்புப் பக்கத்திற்குத் திரும்பு'}</span>
          </button>
        </div>

      </main>
    </div>
  );
};
