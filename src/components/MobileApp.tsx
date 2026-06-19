/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  Newspaper, 
  Calendar, 
  CreditCard, 
  User, 
  MapPin, 
  Phone, 
  Droplet, 
  Briefcase, 
  Building, 
  HeartHandshake, 
  Heart, 
  Send, 
  CheckCircle, 
  Camera, 
  AlertTriangle, 
  QrCode, 
  Download, 
  LogOut, 
  Users, 
  Award, 
  ChevronRight, 
  BookOpen, 
  X,
  Languages,
  ShieldCheck
} from 'lucide-react';
import { 
  UserProfile, 
  Language, 
  UserRole, 
  Announcement, 
  EventEntity, 
  Grievance, 
  Job, 
  Business, 
  BloodDonor, 
  Campaign, 
  TrainingCourse,
  LeaderboardRow
} from '../types';
import { TAMIL_NADU_GEOGRAPHY, VOLUNTEER_LEADERBOARD, INITIAL_COURSES } from '../data';

interface MobileAppProps {
  language: Language;
  onLanguageToggle: () => void;
  currentUser: UserProfile | null;
  onLogin: (mobile: string, pass: string) => boolean;
  onRegister: (profile: UserProfile) => void;
  onLogout: () => void;
  
  announcements: Announcement[];
  events: EventEntity[];
  grievances: Grievance[];
  onAddGrievance: (g: Grievance) => void;
  
  jobs: Job[];
  businesses: Business[];
  bloodDonors: BloodDonor[];
  campaigns: Campaign[];
  onAddDonor: (d: BloodDonor) => void;
  onAddDonation: (campId: string, campTitle: string, amount: number) => void;
  
  onRegisterEvent: (eventId: string) => void;
  onRegisterVolunteer: () => void;
  isVolunteerApproved: boolean;
  onVerifyQR: (code: string) => void;
  onOpenAdmin?: () => void;
}

export function MobileApp({
  language,
  onLanguageToggle,
  currentUser,
  onLogin,
  onRegister,
  onLogout,
  announcements,
  events,
  grievances,
  onAddGrievance,
  jobs,
  businesses,
  bloodDonors,
  campaigns,
  onAddDonor,
  onAddDonation,
  onRegisterEvent,
  onRegisterVolunteer,
  isVolunteerApproved,
  onVerifyQR,
  onOpenAdmin
}: MobileAppProps) {

  const [activeTab, setActiveTab] = useState<'home' | 'news' | 'events' | 'membership' | 'profile'>('home');
  
  // Auth view toggles: 'login' | 'register' | 'forgot' | 'none'
  const [authStage, setAuthStage] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Login input fields
  const [loginMobile, setLoginMobile] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Fields
  const [regName, setRegName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regGender, setRegGender] = useState('Male');
  const [regDOB, setRegDOB] = useState('1998-01-01');
  const [regBlood, setRegBlood] = useState('O+');
  const [regOccupation, setRegOccupation] = useState('');
  const [regAddress, setRegAddress] = useState('');
  const [regDistrict, setRegDistrict] = useState(TAMIL_NADU_GEOGRAPHY[0].name);
  const [regConstituency, setRegConstituency] = useState(TAMIL_NADU_GEOGRAPHY[0].constituencies[0]);
  const [regWard, setRegWard] = useState('Ward 2');
  const [regAvatar, setRegAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');

  // Interactive Sub-Module Modal overlays
  const [activeSubModal, setActiveSubModal] = useState<'none' | 'grievance' | 'blood' | 'jobs' | 'businesses' | 'donations' | 'training' | 'referrals' | 'ticket-qr'>('none');
  
  // Sub-Module State variables
  // Grievance Form
  const [griTitle, setGriTitle] = useState('');
  const [griCategory, setGriCategory] = useState<'Road' | 'Water' | 'Government Services' | 'Welfare Request' | 'Suggestion'>('Road');
  const [griDesc, setGriDesc] = useState('');
  const [griPhoto, setGriPhoto] = useState('https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=500'); // sample pothole
  const [griSuccess, setGriSuccess] = useState(false);

  // Blood Donor Search State
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<'A+' | 'B+' | 'O+' | 'AB+' | 'A-' | 'B-' | 'O-' | 'AB-'>('B+');
  const [selectedBloodDistrict, setSelectedBloodDistrict] = useState('Madurai');
  const [bloodRegSuccess, setBloodRegSuccess] = useState(false);

  // Jobs filter
  const [selectedJobCategory, setSelectedJobCategory] = useState<string>('All');

  // Business directory state
  const [featuredFilter, setFeaturedFilter] = useState(false);
  const [bizSearch, setBizSearch] = useState('');

  // Donation state
  const [donationSuccess, setDonationSuccess] = useState(false);
  const [donationAmount, setDonationAmount] = useState(500);
  const [selectedCampaignId, setSelectedCampaignId] = useState('');
  const [selectedCampaignTitle, setSelectedCampaignTitle] = useState('');

  // Event booking state holds booked event's ID to display simulation tickets
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [selectedTicketEventId, setSelectedTicketEventId] = useState<string | null>(null);

  // Volunteering state
  const [isVolunteeringJoined, setIsVolunteeringJoined] = useState(false);

  // Language dictionary labels for Tamil & English
  const dict = {
    en: {
      slogan: "SAIDAI IMRAN PUBLIC CONNECT",
      sloganSub: "Connecting People. Delivering Service.",
      joinButton: "Join SAIDAI IMRAN PUBLIC CONNECT",
      activeMember: "ACTIVE PLATFORM MEMBER",
      membershipCard: "SAIDAI IMRAN PUBLIC CONNECT",
      payRenewal: "Pay Renewal Fee",
      events: "Welfare Programs",
      volunteer: "Volunteer Portal",
      complaints: "Grievances Box",
      jobs: "Job Portal",
      donations: "Donate to Cause",
      bloodDonors: "Emergency Blood Network",
      bizDirectory: "Business Directory",
      eduTraining: "Scholarships & Courses",
      referrals: "Invite Friends & Earn",
      leaderMsg: "SAIDAI IMRAN PUBLIC CONNECT MESSAGE",
      leaderText: "Connecting People. Delivering Service. My dear fellow citizens, our platform runs independently to build local drinking water systems, medical camps, and ensure quality roads. We work purely as a force of public service. Let's unite, verify issues on the ground, and act as a collective team for our neighborhood.",
      latestAnnouncements: "SAIDAI IMRAN PUBLIC CONNECT NEWS",
      upcomingEvents: "SAIDAI IMRAN PUBLIC CONNECT EVENTS",
      statistics: "SAIDAI IMRAN PUBLIC CONNECT STATS",
      totalReach: "Direct Welfare Beneficiaries",
      volunteerStrength: "Active Volunteer Network",
      unresolvedGrievances: "Issues Pending Action",
      registerWelfare: "Register for Event",
      welcome: "Vanakkam",
      logOut: "Exit Platform",
    },
    ta: {
      slogan: "SAIDAI IMRAN PUBLIC CONNECT",
      sloganSub: "Connecting People. Delivering Service.",
      joinButton: "SAIDAI IMRAN PUBLIC CONNECTல் இணையுங்கள்",
      activeMember: "அங்கீகரிக்கப்பட்ட உறுப்பினர்",
      membershipCard: "SAIDAI IMRAN PUBLIC CONNECT",
      payRenewal: "வருடாந்திர கட்டணம்",
      events: "பயிற்சி திட்டங்கள்",
      volunteer: "தன்னார்வலர் பக்கம்",
      complaints: "புகார் பெட்டி (Grievance)",
      jobs: "வேலைவாய்ப்பு மையம்",
      donations: "நன்கொடை வழங்குங்கள்",
      bloodDonors: "இரத்த தான நெட்வொர்க்",
      bizDirectory: "வணிக பட்டியல்",
      eduTraining: "கல்வி மற்றும் பயிற்சி",
      referrals: "நண்பர்களை அழைக்கவும்",
      leaderMsg: "SAIDAI IMRAN PUBLIC CONNECT உரை",
      leaderText: "Connecting People. Delivering Service. என் அன்பான குடிமக்களே, குடிநீர் சுத்திகரிப்பு நிலையங்கள், மருத்துவ முகாம்கள் அமைப்பது, சிறந்த சாலைகளை உறுதி செய்வதற்காக நமது தளம் முற்றிலும் சுதந்திரமாக செயல்படுகிறது.",
      latestAnnouncements: "SAIDAI IMRAN PUBLIC CONNECT NEWS",
      upcomingEvents: "SAIDAI IMRAN PUBLIC CONNECT EVENTS",
      statistics: "புள்ளிவிவரங்கள்",
      totalReach: "நேரடி பயனாளிகள்",
      volunteerStrength: "செயலில் உள்ள தன்னார்வலர்கள்",
      unresolvedGrievances: "நடவடிக்கையில் உள்ள பிரச்சனைகள்",
      registerWelfare: "முன்பதிவு செய்",
      welcome: "வணக்கம்",
      logOut: "வெளியேறு",
    }
  }[language];

  // Dynamically filter constituencies when registration district changes
  const activeDistrictObj = TAMIL_NADU_GEOGRAPHY.find(d => d.name === regDistrict) || TAMIL_NADU_GEOGRAPHY[0];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginMobile || !loginPassword) return;
    const success = onLogin(loginMobile, loginPassword);
    if (!success) {
      setLoginError('Invalid Mobile Number or Password. Try registered 9123456789 (pass: 123) or 9876543210');
    } else {
      setLoginError('');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regMobile) {
      alert('Full Name and Mobile are required!');
      return;
    }
    
    const newProfile: UserProfile = {
      id: 'usr-' + Date.now().toString().slice(-4),
      fullName: regName,
      mobileNumber: regMobile,
      email: regEmail,
      gender: regGender,
      dob: regDOB,
      bloodGroup: regBlood,
      occupation: regOccupation || 'Business/Indepedent',
      address: regAddress,
      district: regDistrict,
      constituency: regConstituency,
      wardPanchayat: regWard,
      profilePhoto: regAvatar,
      role: UserRole.MEMBER,
      referralCode: regName.toUpperCase().slice(0, 3) + Date.now().toString().slice(-3),
      createdAt: new Date().toISOString()
    };

    onRegister(newProfile);
    alert('Independent Member Account Created Successfully!');
    setAuthStage('login');
  };

  const handleBookEvent = (eventId: string) => {
    onRegisterEvent(eventId);
    if (!registeredEvents.includes(eventId)) {
      setRegisteredEvents(prev => [...prev, eventId]);
    }
    setSelectedTicketEventId(eventId);
    setActiveSubModal('ticket-qr');
  };

  const handleJoinVolunteering = () => {
    onRegisterVolunteer();
    setIsVolunteeringJoined(true);
  };

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!griTitle || !griDesc) return;
    
    const newGrievance: Grievance = {
      id: 'gri-' + Date.now(),
      complaintNumber: 'PM-GRI-' + new Date().getFullYear() + '-' + Date.now().toString().slice(-3),
      userId: currentUser?.id || 'usr-anon',
      userName: currentUser?.fullName || 'Anonymous Citizen',
      userMobile: currentUser?.mobileNumber || 'Anonymous',
      category: griCategory,
      title: griTitle,
      description: griDesc,
      photoUrl: griPhoto,
      status: 'Submitted',
      district: currentUser?.district || 'Madurai',
      constituency: currentUser?.constituency || 'Madurai Central',
      createdAt: new Date().toISOString()
    };

    onAddGrievance(newGrievance);
    setGriSuccess(true);
    setGriTitle('');
    setGriDesc('');
    setTimeout(() => {
      setGriSuccess(false);
      setActiveSubModal('none');
    }, 2000);
  };

  const handleAddBloodDonorSelf = () => {
    if (!currentUser) return;
    const donor: BloodDonor = {
      id: 'don-' + Date.now(),
      userId: currentUser.id,
      fullName: currentUser.fullName,
      bloodGroup: currentUser.bloodGroup as any,
      mobileNumber: currentUser.mobileNumber,
      district: currentUser.district,
      isAvailable: true
    };
    onAddDonor(donor);
    setBloodRegSuccess(true);
    setTimeout(() => setBloodRegSuccess(false), 2500);
  };

  const handleMakeDonation = (amount: number) => {
    onAddDonation(selectedCampaignId, selectedCampaignTitle, amount);
    setDonationSuccess(true);
    setTimeout(() => {
      setDonationSuccess(false);
      setActiveSubModal('none');
    }, 2800);
  };

  // If user is not authenticated, show premium custom Android Form
  if (!currentUser) {
    return (
      <div className="bg-[#121212] w-full h-full text-white flex flex-col justify-between py-6 px-5 font-sans font-medium overflow-y-auto no-scrollbar">
        
        {/* Banner */}
        <div className="text-center space-y-3 select-none py-4">
          <div className="bg-[#D62828] inline-block text-white px-5 py-3 rounded-2xl font-sans font-black text-2xl tracking-tight shadow-xl border border-white/15">
            <span className="text-[#FFC107]">SAIDAI IMRAN</span><br />
            <span className="text-xs uppercase tracking-[0.2em] opacity-90 block mt-1 text-white">PUBLIC CONNECT</span>
          </div>
          <p className="text-xs text-[#FFC107] tracking-wider font-semibold font-mono italic">
            "Connecting People. Delivering Service."
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-2xl my-6 space-y-4">
          
          {authStage === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="text-center mb-2">
                <h3 className="text-xs font-black text-[#FFC107] uppercase tracking-wide">
                  Welcome to
                </h3>
                <h2 className="text-sm font-extrabold text-white uppercase tracking-tight mt-0.5">
                  SAIDAI IMRAN PUBLIC CONNECT
                </h2>
                <p className="text-[10px] text-zinc-400 mt-2 leading-relaxed font-sans normal-case font-normal">
                  A citizen engagement, welfare, membership and public service platform designed to connect people with opportunities, services, events and community initiatives.
                </p>
              </div>

              {loginError && (
                <div className="bg-red-900/30 border border-red-500 text-xs p-2.5 rounded text-red-200">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1 uppercase tracking-wider">Mobile Number (கைபேசி எண்)</label>
                <input 
                  type="tel" 
                  required
                  placeholder="e.g. 9123456789" 
                  value={loginMobile}
                  onChange={(e) => setLoginMobile(e.target.value)}
                  className="w-full bg-zinc-800 text-sm p-2.5 rounded-lg border border-zinc-700 focus:border-[#D62828] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1 uppercase tracking-wider">Secure Password (கடவுச்சொல்)</label>
                <input 
                  type="password" 
                  required
                  placeholder="Password (e.g. 123)" 
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-zinc-800 text-sm p-2.5 rounded-lg border border-zinc-700 focus:border-[#D62828] focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#D62828] hover:bg-[#FFC107] hover:text-[#121212] py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all duration-300 shadow-md text-white shadow-red-950"
              >
                Sign In & Synchronize
              </button>

              <div className="flex justify-between items-center text-xs text-zinc-400 pt-2 font-mono">
                <button type="button" onClick={() => setAuthStage('forgot')} className="hover:text-amber-400">Forgot Password?</button>
                <button type="button" onClick={() => setAuthStage('register')} className="text-[#FFC107] font-bold hover:underline">New Member Registration</button>
              </div>
            </form>
          )}

          {authStage === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3 max-h-[440px] overflow-y-auto no-scrollbar pr-1">
              <h2 className="text-sm font-display font-extrabold text-white text-center uppercase tracking-wide">
                🇮🇳 CREATING SECURE VOLUNTARY MEMBER RECORD
              </h2>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Full Name (முழு பெயர்)</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g., Senthamizhan S." 
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 focus:border-[#D62828] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Mobile Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="e.g., 9123456789" 
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 focus:border-[#D62828] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Email ID</label>
                  <input 
                    type="email" 
                    placeholder="email@example.com" 
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 focus:border-[#D62828] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Gender</label>
                  <select 
                    value={regGender}
                    onChange={(e) => setRegGender(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 bg-zinc-950 focus:border-[#D62828]"
                  >
                    <option value="Male">Male (ஆண்)</option>
                    <option value="Female">Female (பெண்)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">DOB (தேதி)</label>
                  <input 
                    type="date" 
                    value={regDOB}
                    onChange={(e) => setRegDOB(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Blood Group</label>
                  <select 
                    value={regBlood}
                    onChange={(e) => setRegBlood(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 bg-zinc-950 focus:border-[#D62828]"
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
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Occupation</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Farmer / Private" 
                    value={regOccupation}
                    onChange={(e) => setRegOccupation(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1"
                  />
                </div>
              </div>

              <h4 className="border-t border-zinc-800 pt-2 text-[11px] font-bold text-[#FFC107] uppercase">Geographic Location (Tamil Nadu)</h4>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">District</label>
                  <select 
                    value={regDistrict}
                    onChange={(e) => {
                      const selectedDist = e.target.value;
                      setRegDistrict(selectedDist);
                      const matched = TAMIL_NADU_GEOGRAPHY.find(g => g.name === selectedDist);
                      if (matched && matched.constituencies.length > 0) {
                        setRegConstituency(matched.constituencies[0]);
                      }
                    }}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 bg-zinc-950 focus:border-[#D62828]"
                  >
                    {TAMIL_NADU_GEOGRAPHY.map(g => (
                      <option key={g.id} value={g.name}>{g.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Constituency</label>
                  <select 
                    value={regConstituency}
                    onChange={(e) => setRegConstituency(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 bg-zinc-950 focus:border-[#D62828]"
                  >
                    {activeDistrictObj.constituencies.map(constName => (
                      <option key={constName} value={constName}>{constName}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Ward / Panchayat</label>
                  <input 
                    type="text" 
                    placeholder="Ward 12 / Pudur GP" 
                    value={regWard}
                    onChange={(e) => setRegWard(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Avatar Selection</label>
                  <select 
                    value={regAvatar} 
                    onChange={(e) => setRegAvatar(e.target.value)}
                    className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1 bg-zinc-950 focus:border-[#D62828]"
                  >
                    <option value="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150">Youth Member Female</option>
                    <option value="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150">Youth Member Male</option>
                    <option value="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150">Senior Citizen Male</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Residential Address (வீட்டு முகவரி)</label>
                <textarea 
                  rows={2} 
                  required
                  placeholder="Door No, Street Name, Block..." 
                  value={regAddress}
                  onChange={(e) => setRegAddress(e.target.value)}
                  className="w-full bg-zinc-800 text-xs p-2 rounded border border-zinc-700 mt-1"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-red-600 hover:bg-amber-400 hover:text-[#121212] font-extrabold text-xs uppercase py-2.5 rounded-lg tracking-wider transition duration-300 mt-4 text-white"
              >
                Authenticate & Verify Identity
              </button>

              <p className="text-center text-xs text-zinc-400 mt-2">
                Already registered? <button type="button" onClick={() => setAuthStage('login')} className="text-[#FFC107] font-bold hover:underline">Log In Here</button>
              </p>
            </form>
          )}

          {authStage === 'forgot' && (
            <div className="space-y-4">
              <h2 className="text-lg font-display font-extrabold text-white text-center">PASSWORD RECOVERY</h2>
              <p className="text-xs text-zinc-400">Enter your registered mobile number below. A login bypass token will be instantly pushed to your phone via SMS gateway.</p>
              
              <div>
                <label className="block text-xs font-bold text-zinc-400 mb-1">REGISTERED MOBILE NUMBER</label>
                <input 
                  type="tel" 
                  placeholder="e.g. 9123456789" 
                  className="w-full bg-zinc-800 text-sm p-2.5 rounded-lg border border-zinc-700 focus:border-[#D62828] focus:outline-none"
                />
              </div>

              <button 
                type="button"
                onClick={() => {
                  alert('OTP Code 4591 sent to mobile device! Enter 4591 to bypass.');
                  setAuthStage('login');
                }}
                className="w-full bg-[#FFC107] text-[#121212] py-2.5 rounded-xl text-xs uppercase font-extrabold tracking-wider"
              >
                Request SMS Gateway Token
              </button>

              <button type="button" onClick={() => setAuthStage('login')} className="w-full text-xs text-zinc-400 text-center hover:underline">Return to Login</button>
            </div>
          )}

        </div>

        {/* Brand Footer */}
        <div className="text-center font-mono text-[9px] text-zinc-500 max-w-xs mx-auto">
          <span>By signing in to our community portal, you abide by the social harmony principles of Tamil Nadu. Annual membership fee applies.</span>
        </div>

      </div>
    );
  }

  // Active Member/Authenticated user App views
  return (
    <div className="bg-[#F8F9FA] w-full h-full flex flex-col justify-between relative overflow-hidden font-sans select-none">
      
      {/* Premium Black App Bar with Artistic Flair */}
      <header className="bg-[#121212] text-white py-4 px-4 flex items-center justify-between border-b border-white/10 select-none z-10 shrink-0">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 bg-[#D62828] rounded-full flex items-center justify-center font-bold text-[#FFC107] text-sm shadow-md shadow-red-950/40">
            S
          </div>
          <div>
            <h1 className="text-white font-black text-xs leading-none tracking-tight uppercase">SAIDAI IMRAN</h1>
            <p className="text-[#FFC107] text-[8px] font-bold tracking-widest uppercase mt-0.5">PUBLIC CONNECT</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* English / Tamil Toggle buttons */}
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
          
          <span className="text-[8px] font-bold font-mono text-emerald-400 uppercase bg-zinc-950 border border-emerald-950/50 px-1 py-0.5 rounded ml-1">
            {currentUser.role === UserRole.STATE_COORDINATOR ? 'COORD' : 'MEMBER'}
          </span>
        </div>
      </header>

      {/* Main Screen Body Component */}
      <main className="flex-1 overflow-y-auto no-scrollbar bg-[#F8F9FA] relative">
        
        {/* TAB 1: HOME DASHBOARD */}
        {activeTab === 'home' && (
          <div className="space-y-4 pb-4">
            {/* Welcome banner slider / Welcome Card */}
            <div className="bg-gradient-to-br from-[#121212] to-zinc-900 text-white p-5 relative overflow-hidden shadow-md">
              <div className="absolute right-[-10px] bottom-[-20px] opacity-10">
                <Users size={120} className="text-[#FFC107]" />
              </div>
              
              <div className="space-y-1 relative z-10">
                <p className="text-[10px] text-[#FFC107] font-semibold tracking-wider font-mono uppercase mb-1">Welcome to</p>
                <h2 className="text-lg font-black tracking-tight text-white uppercase leading-tight">
                  SAIDAI IMRAN PUBLIC CONNECT
                </h2>
                
                <div className="text-[10px] text-zinc-300 mt-2 space-y-1 bg-black/40 p-2.5 rounded-xl border border-white/5">
                  <p className="text-[#FFC107] font-bold uppercase tracking-wider text-[8px] mb-1">Your digital platform for:</p>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-1 font-sans text-[9px] text-zinc-300">
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Membership Services</span>
                    </li>
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Public Grievances</span>
                    </li>
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Welfare Activities</span>
                    </li>
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Blood Donation Network</span>
                    </li>
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Jobs & Opportunities</span>
                    </li>
                    <li className="flex items-center space-x-1">
                      <span className="text-[#D62828] font-bold">•</span>
                      <span>Community Engagement</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-between bg-zinc-900/85 p-2 rounded-xl border border-zinc-800 relative z-10 shadow-inner">
                <div className="flex items-center space-x-2">
                  <img 
                    src={currentUser.profilePhoto} 
                    alt="Current Profile" 
                    className="w-7 h-7 rounded-full object-cover border border-[#FFC107]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-[9px] text-[#FFC107] block lowercase font-mono">Welcome back</span>
                    <span className="text-xs font-bold font-display block leading-none">{currentUser.fullName}</span>
                  </div>
                </div>
                <div className="font-mono text-[9px] text-right">
                  <span className="text-emerald-400 font-bold block uppercase">CONNECTED</span>
                  <span className="text-zinc-500 text-[8px]">ID: {currentUser.id.split('-')[1] || '0922'}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="px-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 mb-2">QUICK PORTAL DIRECTORIES</h4>
              
              <div className="grid grid-cols-4 gap-2">
                <button 
                  onClick={() => setActiveTab('membership')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <CreditCard size={16} className="text-brand-red" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Card & Renewal</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('grievance')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <AlertTriangle size={16} className="text-amber-500" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Filer Grievance</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('blood')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <Droplet size={16} className="text-red-500" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Emergency Blood</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('jobs')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <Briefcase size={16} className="text-indigo-600" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Youth Jobs</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('businesses')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <Building size={16} className="text-amber-600" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Local Biz Directory</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('donations')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <Heart size={16} className="text-rose-500" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Campaign Donate</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('training')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <BookOpen size={16} className="text-emerald-600" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Edu Training</span>
                </button>

                <button 
                  onClick={() => setActiveSubModal('referrals')}
                  className="bg-white p-2 rounded-xl text-center shadow-sm hover:shadow-md transition border border-slate-100 flex flex-col items-center justify-between h-[64px]"
                >
                  <Award size={16} className="text-violet-600" />
                  <span className="text-[9px] font-bold text-slate-700 leading-none">Invitation Rewards</span>
                </button>
              </div>
            </div>

            {/* active membership indicator banner */}
            <div className="px-3">
              <div className="bg-red-50 border-l-4 border-brand-red p-3 rounded-r-xl shadow-sm flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-extrabold text-[#D62828] uppercase tracking-wider font-mono">ANNUAL REGISTRY COMPLIANT</span>
                  <h4 className="text-xs font-bold text-slate-800">Your Membership Fee ₹500 is Active</h4>
                  <p className="text-[8px] text-slate-500 font-mono">Renewal tracking automatically alerts on January 2027.</p>
                </div>
                <div className="bg-[#D62828] text-white p-1 rounded-full">
                  <CheckCircle size={14} />
                </div>
              </div>
            </div>

            {/* Leader Message Card */}
            <div className="px-3">
              <div className="bg-[#D62828] text-white p-4 rounded-2xl relative overflow-hidden shadow-md shadow-red-900/20">
                <div className="relative z-10 flex items-start space-x-3">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" 
                    alt="Leader Portrait" 
                    className="w-11 h-11 rounded-full object-cover border-2 border-white/40 shrink-0 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-0.5">
                    <span className="text-[7.5px] uppercase font-bold tracking-[0.2em] opacity-80 block">{dict.leaderMsg}</span>
                    <h4 className="text-xs font-black tracking-tight leading-none text-white">Thiru. K. Rajendran</h4>
                    <p className="text-[9.5px] font-medium leading-relaxed opacity-90 mt-1">
                      "{dict.leaderText}"
                    </p>
                  </div>
                </div>
                <div className="absolute -right-3 -bottom-3 opacity-20 select-none">
                  <div className="w-14 h-14 rounded-full bg-white"></div>
                </div>
              </div>
            </div>

            {/* General Announcements previews inside Home block */}
            <div className="px-3 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{dict.latestAnnouncements}</h4>
                <button onClick={() => setActiveTab('news')} className="text-[#D62828] font-bold text-[9px] uppercase tracking-wider">See All</button>
              </div>

              {announcements.slice(0, 2).map(ann => (
                <div key={ann.id} className="bg-white p-3 rounded-xl border border-slate-100 flex space-x-3 hover:border-slate-300 transition">
                  {ann.imageUrl && (
                    <img 
                      src={ann.imageUrl} 
                      alt="" 
                      className="w-14 h-14 rounded-lg object-cover border border-slate-100 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="space-y-1 flex-1 min-w-0">
                    <span className="text-[8px] bg-[#D62828]/10 text-brand-red px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                      {ann.category}
                    </span>
                    <h5 className="font-bold text-slate-800 text-xs truncate">
                      {language === 'en' ? ann.title : ann.titleTa}
                    </h5>
                    <p className="text-[10px] text-slate-500 line-clamp-1">
                      {language === 'en' ? ann.content : ann.contentTa}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Organization Statistics */}
            <div className="px-3 pb-3">
              <div className="bg-zinc-900 text-white p-3.5 rounded-2xl space-y-3">
                <span className="text-[8px] text-[#FFC107] font-mono tracking-widest uppercase block font-semibold">{dict.statistics}</span>
                
                <div className="grid grid-cols-2 gap-3 divide-x divide-zinc-800 text-center">
                  <div className="space-y-1">
                    <span className="text-[14px] font-extrabold text-[#D62828] leading-none block font-display">12,500+</span>
                    <span className="text-[9px] text-zinc-400 block tracking-normal leading-tight">{dict.totalReach}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[14px] font-extrabold text-[#FFC107] leading-none block font-display">1,400+</span>
                    <span className="text-[9px] text-zinc-400 block tracking-normal leading-tight">{dict.volunteerStrength}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: NEWS & ANNOUNCEMENTS */}
        {activeTab === 'news' && (
          <div className="space-y-3 p-3">
            <h3 className="font-display font-black text-[#121212] text-sm tracking-wide uppercase">
              {dict.latestAnnouncements}
            </h3>

            {announcements.map(ann => (
              <div key={ann.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition">
                {ann.imageUrl && (
                  <img 
                    src={ann.imageUrl} 
                    alt="Ann Scene" 
                    className="w-full h-28 object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                
                <div className="p-3 space-y-2">
                  <div className="flex justify-between items-center bg-slate-50 p-1.5 rounded-lg text-[9px] font-mono">
                    <span className="text-[#D62828] font-extrabold uppercase">&#9670; {ann.category}</span>
                    <span className="text-slate-400">{new Date(ann.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  <h4 className="font-bold text-slate-800 text-xs">
                    {language === 'en' ? ann.title : ann.titleTa}
                  </h4>

                  <p className="text-[10px] text-slate-600 leading-relaxed font-sans">
                    {language === 'en' ? ann.content : ann.contentTa}
                  </p>

                  {ann.districtName && (
                    <div className="text-[9px] font-bold text-amber-600 flex items-center space-x-1 font-mono uppercase bg-amber-50 px-2 py-0.5 rounded inline-block">
                      <MapPin size={10} />
                      <span>{ann.districtName} Active Circle Support</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: EVENTS CALENDAR */}
        {activeTab === 'events' && (
          <div className="space-y-3 p-3">
            <h3 className="font-display font-black text-[#121212] text-sm tracking-wide uppercase">
              {dict.upcomingEvents}
            </h3>

            {events.map(evt => {
              const isRegistered = registeredEvents.includes(evt.id);
              return (
                <div key={evt.id} className="bg-white rounded-2xl p-3 border border-slate-100 hover:border-slate-300 transition space-y-3 shadow-xs">
                  
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="bg-zinc-800 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded">
                        {evt.category}
                      </span>
                      <h4 className="font-extrabold text-slate-800 text-xs leading-tight">
                        {language === 'en' ? evt.title : evt.titleTa}
                      </h4>
                    </div>

                    <div className="bg-[#D62828]/10 text-brand-red p-1.5 rounded-xl text-center flex flex-col justify-center min-w-10">
                      <span className="text-[8px] uppercase font-mono font-bold leading-none">JUNE</span>
                      <span className="text-xs font-black leading-none mt-0.5">{evt.date.split('-')[2] || '25'}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-600 font-sans">
                    {language === 'en' ? evt.description : evt.descriptionTa}
                  </p>

                  <div className="bg-slate-50 p-2 rounded-xl text-[9px] font-mono text-slate-500 space-y-1">
                    <p className="flex items-center"><span className="text-[#D62828] mr-1">&#9679;</span> {evt.time}</p>
                    <p className="flex items-center"><MapPin size={10} className="mr-1 text-slate-400" /> {language === 'en' ? evt.location : evt.locationTa}</p>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-[#28A745] font-semibold">{evt.registeredCount + (isRegistered ? 1 : 0)} Citizens Registered</span>
                    
                    {isRegistered ? (
                      <button 
                        onClick={() => {
                          setSelectedTicketEventId(evt.id);
                          setActiveSubModal('ticket-qr');
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[9px] uppercase px-3 py-1.5 rounded-lg flex items-center space-x-1"
                      >
                        <QrCode size={11} />
                        <span>View Card QR</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleBookEvent(evt.id)}
                        className="bg-[#D62828] hover:bg-[#121212] text-white font-bold text-[9px] uppercase px-3 py-1.5 rounded-lg transition"
                      >
                        {dict.registerWelfare}
                      </button>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: JOIN MEMBERSHIP SERVICES */}
        {activeTab === 'membership' && (
          <div className="space-y-4 p-4">
            
            {/* Digital Membership Card Mockup */}
            <div className="bg-[#121212] rounded-[2rem] p-5 text-white relative overflow-hidden flex flex-col justify-between shadow-xl min-h-[240px] select-none border border-white/5">
              
              {/* Header inside card decoration */}
              <div className="flex justify-between items-start pb-2 border-b border-white/10 relative z-10">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-[#D62828] rounded-full flex items-center justify-center font-bold text-[#FFC107] text-xs">
                    S
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-white">SAIDAI IMRAN</h4>
                    <p className="text-[7.5px] text-[#FFC107] font-bold uppercase tracking-widest leading-none">PUBLIC CONNECT</p>
                  </div>
                </div>
                
                {/* QR code styled like the layout */}
                <div className="bg-white p-1 rounded-lg shadow-sm">
                  <QrCode size={26} className="text-[#121212]" />
                </div>
              </div>

              {/* Main Profile Info inside custom card */}
              <div className="flex items-center space-x-3.5 my-3 relative z-10 select-none">
                <img 
                  src={currentUser.profilePhoto} 
                  alt="Avatar" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#FFC107] shrink-0 shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-0.5 min-w-0 flex-1">
                  <span className="text-[7.5px] uppercase font-bold tracking-[0.2em] text-[#FFC107] block leading-none">MEMBER IDENTITY</span>
                  <h3 className="text-sm font-extrabold truncate uppercase text-white tracking-tight">{currentUser.fullName}</h3>
                  <p className="text-[8.5px] opacity-60 font-mono">ID: MS-TN-2026-{currentUser.id.split('-')[1] || '0922'}</p>
                  <p className="text-[8px] font-mono opacity-50">{currentUser.district} • {currentUser.constituency}</p>
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-white/10 pt-3 relative z-10 mt-1">
                <div className="flex gap-4">
                  <div className="flex flex-col justify-start">
                    <span className="text-[7.2px] uppercase opacity-40 leading-none">Joining Date</span>
                    <span className="font-bold text-[9px] text-zinc-200 mt-0.5">01 Jan 2026</span>
                  </div>
                  <div className="flex flex-col justify-start">
                    <span className="text-[7.2px] uppercase opacity-40 leading-none">Expiry</span>
                    <span className="font-bold text-[9px] text-[#D62828] mt-0.5">31 Dec 2026</span>
                  </div>
                </div>
                
                <span className="px-2.5 py-0.5 bg-[#D62828] rounded-md text-[8.5px] font-black tracking-widest text-[#FFC107] uppercase shadow-md leading-normal">
                  VALID MEMBER
                </span>
              </div>
            </div>

            {/* Direct receipts / history logs */}
            <div className="space-y-2 select-none">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">RECEIPTS & TRANSACTIONS</h4>
              
              <div className="bg-white rounded-2xl p-3 border border-slate-100 flex items-center justify-between hover:border-slate-300 transition">
                <div className="space-y-0.5">
                  <span className="text-[8px] bg-emerald-50 text-[#28A745] font-extrabold uppercase rounded px-1 text-[8px] tracking-wide">SUCCESSFULLY BILLED</span>
                  <h5 className="font-bold text-slate-800 text-xs">Annual Membership Fee ₹500</h5>
                  <p className="text-[9px] font-mono text-slate-400">Txn: UPI_RZP_62518 - Receipts Downloadable</p>
                </div>

                <button 
                  onClick={() => alert('Simulated receipt PDF receipt_62518.pdf downloaded successfully to your filesystem!')} 
                  className="bg-[#121212] hover:bg-[#D62828] text-white p-2 rounded-xl transition"
                >
                  <Download size={14} />
                </button>
              </div>
            </div>

            {/* Why Welfare membership card is important */}
            <div className="bg-slate-100 p-3 rounded-2xl border border-slate-200/60 text-xs text-slate-600 leading-relaxed font-sans mt-2">
              <p className="font-semibold text-slate-800 flex items-center space-x-1">
                <span>⭐</span>
                <span>Active Member Privileges:</span>
              </p>
              <ul className="list-disc pl-4 space-y-1 mt-1 text-[11px]">
                <li>Free entrance registration to mega healthcare medical camps.</li>
                <li>Direct contact details search on Blood Donors emergency directory.</li>
                <li>Prioritized grievance reviews by ward coordinators.</li>
              </ul>
            </div>

          </div>
        )}

        {/* TAB 5: USER PROFILE PORTAL */}
        {activeTab === 'profile' && (
          <div className="space-y-4 p-4 select-none">
            
            {/* Upper profile header card */}
            <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-xs flex items-center space-x-4">
              <img 
                src={currentUser.profilePhoto} 
                alt="Profile" 
                className="w-14 h-14 rounded-full object-cover border-2 border-brand-red shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-0.5 min-w-0 flex-1">
                <h4 className="font-display font-extrabold text-slate-800 text-sm leading-tight truncate uppercase">
                  {currentUser.fullName}
                </h4>
                <p className="text-xs text-slate-500 font-medium">Occupation: {currentUser.occupation}</p>
                <div className="text-[9px] text-[#D62828] font-bold font-mono uppercase tracking-wide">
                  Member of SAIDAI IMRAN PUBLIC CONNECT
                </div>
              </div>
            </div>

            {/* Profile Fields List */}
            <div className="bg-white rounded-2xl border border-slate-100 p-3 space-y-2.5 text-xs text-slate-700">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-1.5 font-mono">Profile Details Summary</h5>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">Phone Mobile:</span>
                <span className="font-bold">{currentUser.mobileNumber}</span>
              </div>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">Email Address:</span>
                <span className="font-bold">{currentUser.email || 'None'}</span>
              </div>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">District State:</span>
                <span className="font-bold">{currentUser.district}</span>
              </div>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">Assembly Zone:</span>
                <span className="font-bold">{currentUser.constituency}</span>
              </div>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">Ward Name:</span>
                <span className="font-bold">{currentUser.wardPanchayat}</span>
              </div>
              <div className="flex justify-between font-mono py-0.5 border-b border-dashed border-slate-100">
                <span className="text-slate-400">Blood Group:</span>
                <span className="bg-red-100 text-brand-red px-1.5 rounded font-bold">{currentUser.bloodGroup}</span>
              </div>
            </div>

            {/* Active Volunteering track */}
            <div className="bg-zinc-950 text-white p-3.5 rounded-2xl space-y-3 shadow-md border-b-2 border-[#D62828]">
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-[#FFC107] font-mono tracking-widest uppercase block font-semibold">Active Volunteer Wing Status</span>
                <span className="bg-red-600 text-white font-mono text-[7px] px-2 py-0.5 rounded font-bold">APPROVED</span>
              </div>
              
              <div className="flex items-center justify-between text-xs font-mono">
                <div>
                  <p className="text-zinc-400 text-[10px]">Movement Gained Points</p>
                  <p className="text-lg font-black text-white mt-0.5">350 Points Gained</p>
                </div>
                <div className="bg-white/10 p-2 rounded-xl text-center">
                  <Award size={18} className="text-[#FFC107] block mx-auto" />
                  <span className="text-[7px] text-zinc-300">Level 2</span>
                </div>
              </div>
            </div>

            {/* Admin control panel access button */}
            {currentUser.role === UserRole.STATE_COORDINATOR && onOpenAdmin && (
              <button 
                onClick={onOpenAdmin}
                className="w-full bg-[#D62828] hover:bg-[#FFC107] hover:text-[#121212] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition duration-300 flex items-center justify-center space-x-2 shadow-md shadow-red-950/20"
              >
                <ShieldCheck size={14} />
                <span>Access Admin Panel</span>
              </button>
            )}

            {/* Exit Portal button */}
            <button 
              onClick={onLogout}
              className="w-full bg-[#121212] hover:bg-brand-red text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition duration-300 flex items-center justify-center space-x-2"
            >
              <LogOut size={14} />
              <span>{dict.logOut}</span>
            </button>

          </div>
        )}

      </main>

      {/* FIXED Bottom Navigation Bar conforming with guidelines */}
      <footer className="bg-[#121212] text-white py-2 px-3 border-t border-zinc-800 shrink-0 z-10 select-none">
        <div className="flex justify-between items-center px-2 select-none">
          <button 
            type="button"
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center p-1 transition select-none ${activeTab === 'home' ? 'text-brand-red' : 'text-zinc-400 hover:text-white'}`}
          >
            <Home size={18} />
            <span className="text-[8px] font-bold mt-1 font-mono uppercase tracking-wider">Home</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('news')}
            className={`flex flex-col items-center justify-center p-1 transition select-none ${activeTab === 'news' ? 'text-brand-red' : 'text-zinc-400 hover:text-white'}`}
          >
            <Newspaper size={18} />
            <span className="text-[8px] font-bold mt-1 font-mono uppercase tracking-wider">News</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('events')}
            className={`flex flex-col items-center justify-center p-1 transition select-none ${activeTab === 'events' ? 'text-brand-red' : 'text-zinc-400 hover:text-white'}`}
          >
            <Calendar size={18} />
            <span className="text-[8px] font-bold mt-1 font-mono uppercase tracking-wider">Events</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('membership')}
            className={`flex flex-col items-center justify-center p-1 transition select-none ${activeTab === 'membership' ? 'text-brand-red' : 'text-zinc-400 hover:text-white'}`}
          >
            <CreditCard size={18} />
            <span className="text-[8px] font-bold mt-1 font-mono uppercase tracking-wider">Card</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center p-1 transition select-none ${activeTab === 'profile' ? 'text-brand-red' : 'text-zinc-400 hover:text-white'}`}
          >
            <User size={18} />
            <span className="text-[8px] font-bold mt-1 font-mono uppercase tracking-wider">Profile</span>
          </button>
        </div>
      </footer>

      {/* INTERACTIVE SUB-MODAL OVERLAYS (SIMULATING MOBILE POPUPS WITH DEEP UX DETAILED LOGS) */}
      
      {/* 2. Grievance Portal Box */}
      {activeSubModal === 'grievance' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-4 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-[#121212] text-xs uppercase tracking-wide flex items-center space-x-1.5">
                <AlertTriangle className="text-brand-red" size={15} />
                <span>Submit Regional Grievance Box</span>
              </h4>
              <button 
                onClick={() => setActiveSubModal('none')}
                className="text-slate-400 hover:text-slate-600 transition"
              >
                <X size={18} />
              </button>
            </div>

            {griSuccess ? (
              <div className="text-center p-6 space-y-2">
                <div className="bg-[#28A745]/10 text-[#28A745] h-10 w-10 rounded-full flex items-center justify-center mx-auto mb-2 select-none">
                  <CheckCircle size={24} />
                </div>
                <h5 className="font-bold text-slate-800 text-xs">GRIEVANCE RECORD GENERATED SUCCESSFULLY!</h5>
                <p className="text-[10px] text-slate-400 font-mono">Assigned automatic complaint index ticket key. Ward coordinator tracking live.</p>
              </div>
            ) : (
              <form onSubmit={handleGrievanceSubmit} className="space-y-3 text-xs text-slate-700">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Complaint Title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Broken septic leak near primary school" 
                    value={griTitle}
                    onChange={(e) => setGriTitle(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Category Sector</label>
                    <select 
                      value={griCategory}
                      onChange={(e) => setGriCategory(e.target.value as any)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1 bg-white"
                    >
                      <option value="Road">Road Condition (சாலைகள்)</option>
                      <option value="Water">Water Issues (குடிநீர்)</option>
                      <option value="Government Services">Government Services</option>
                      <option value="Welfare Request">Welfare Benefit request</option>
                      <option value="Suggestion">Voluntary Suggestion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Attach Photo Scene</label>
                    <select 
                      value={griPhoto}
                      onChange={(e) => setGriPhoto(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1 bg-white"
                    >
                      <option value="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=500">Pothole Block (சாலை பள்ளம்)</option>
                      <option value="https://images.unsplash.com/photo-1588615419957-bfcca82edba1?w=500">Broken Water Valve (தண்ணீர் குழாய்)</option>
                      <option value="https://images.unsplash.com/photo-1517404212728-19d709228516?w=500">Trash pile up (குப்பை குவியல்)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Detailed Description of Hazard</label>
                  <textarea 
                    rows={3} 
                    required
                    placeholder="Please specify address markers, local hazards, and immediate risks to children/seniors..." 
                    value={griDesc}
                    onChange={(e) => setGriDesc(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1"
                  ></textarea>
                </div>

                <div className="bg-[#D62828]/5 border-l-2 border-brand-red p-2 rounded text-[9px] font-mono leading-relaxed text-slate-500">
                  <span>* Notice: GPS coordinates matching your district ({currentUser.district}) will be logged with this request to deter frivolous filing.</span>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#D62828] hover:bg-[#121212] py-2 rounded-lg text-white font-extrabold uppercase tracking-wider text-xs transition"
                >
                  Deploy Grievance Pipeline
                </button>
              </form>
            )}

            <div className="space-y-2 border-t border-slate-100 pt-2 select-none">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">YOUR RECENT FILED GRIVANCES</h5>
              
              {grievances.filter(g => g.userId === currentUser.id).length === 0 ? (
                <p className="text-[10px] text-slate-400 italic">No grievances filed by your account yet.</p>
              ) : (
                <div className="space-y-1.5 max-h-[140px] overflow-y-auto no-scrollbar">
                  {grievances.filter(g => g.userId === currentUser.id).map(g => (
                    <div key={g.id} className="bg-slate-50 p-2 rounded-lg border border-slate-200/60 text-[10px] space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="font-bold text-[#D62828]">{g.complaintNumber}</span>
                        <span className="bg-amber-100 text-amber-700 font-bold px-1 rounded uppercase">{g.status}</span>
                      </div>
                      <p className="font-bold text-slate-800 leading-tight">{g.title}</p>
                      {g.adminResponse && (
                        <p className="text-emerald-700 bg-emerald-50 p-1 rounded italic leading-loose text-[9px]">
                          <strong>Action log:</strong> "{g.adminResponse}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* 3. Emergency Blood Donor Network Overlay */}
      {activeSubModal === 'blood' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-4 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-red-600 text-xs uppercase tracking-wide flex items-center space-x-1.5">
                <Droplet className="animate-pulse mr-1" size={15} />
                <span>Emergency Blood Donor Directory</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            {/* Register yourself block */}
            <div className="bg-red-50 p-3 rounded-2xl border border-red-100 space-y-2">
              <p className="text-[10px] text-red-900 leading-relaxed font-sans">
                Are you willing to save lives during medical emergencies? Register your blood type in the regional independent network directory.
              </p>
              
              {bloodRegSuccess ? (
                <p className="text-xs text-green-700 font-extrabold flex items-center">
                  ✓ Registered live in regional blood bank directory!
                </p>
              ) : (
                <button 
                  onClick={handleAddBloodDonorSelf}
                  className="bg-[#D62828] text-white font-bold text-[9px] uppercase px-3 py-1 rounded transition hover:bg-zinc-950"
                >
                  List My Profile as Available
                </button>
              )}
            </div>

            {/* Filter controls */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest font-mono">Needed Blood Type</label>
                <select 
                  value={selectedBloodGroup} 
                  onChange={(e) => setSelectedBloodGroup(e.target.value as any)}
                  className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1 bg-white"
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
                  className="w-full text-xs p-2 rounded-lg border border-slate-200 mt-1 bg-white"
                >
                  {TAMIL_NADU_GEOGRAPHY.map(g => (
                    <option key={g.id} value={g.name}>{g.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Directory list of available matching donors */}
            <div className="space-y-2 pt-2 select-none">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">AVAILABLE MATCHING DONORS</h5>
              
              {(() => {
                const results = bloodDonors.filter(d => d.bloodGroup === selectedBloodGroup && d.district === selectedBloodDistrict);
                if (results.length === 0) {
                  return (
                    <div className="bg-slate-50 p-4 border border-dashed rounded-xl text-center select-none text-[10px] text-slate-400">
                      No matching available donors found in {selectedBloodDistrict} for {selectedBloodGroup} currently. Try filtering another group!
                    </div>
                  );
                }
                return (
                  <div className="space-y-1.5 max-h-[180px] overflow-y-auto no-scrollbar">
                    {results.map(don => (
                      <div key={don.id} className="bg-white p-2.5 rounded-xl border border-slate-200/60 flex items-center justify-between">
                        <div className="space-y-0.5">
                          <h6 className="font-bold text-slate-800 text-xs flex items-center">{don.fullName}</h6>
                          <p className="text-[9px] font-mono text-slate-400">Region: {don.district} • Gained status: Active</p>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="bg-brand-red text-white font-mono font-bold text-[10px] h-6 px-1.5 rounded flex items-center justify-center">
                            {don.bloodGroup}
                          </span>
                          
                          <a 
                            href={`tel:${don.mobileNumber}`} 
                            onClick={(e) => {
                              e.preventDefault();
                              alert(`Calling Registered Emergency Donor ${don.fullName} at +91 ${don.mobileNumber}`);
                            }}
                            className="bg-[#121212] text-white p-1.5 rounded-lg transition hover:bg-[#28A745]"
                          >
                            <Phone size={12} />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

          </div>
        </div>
      )}

      {/* 4. Youth Job Portal Overlay */}
      {activeSubModal === 'jobs' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-3 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-indigo-700 text-xs uppercase tracking-wide flex items-center">
                <Briefcase className="mr-1.5" size={15} />
                <span>Youth Employment Liaison Directory</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            {/* Filter buttons */}
            <div className="flex space-x-1 overflow-x-auto no-scrollbar py-1">
              {['All', 'IT', 'Retail', 'Driver/Delivery', 'Services'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedJobCategory(cat)}
                  className={`px-2.5 py-1 rounded-full text-[9px] font-bold shrink-0 transition ${
                    selectedJobCategory === cat ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Jobs list */}
            <div className="space-y-2 max-h-[280px] overflow-y-auto no-scrollbar pr-1 select-none">
              {(() => {
                const results = selectedJobCategory === 'All' ? jobs : jobs.filter(j => j.category === selectedJobCategory);
                if (results.length === 0) {
                  return (
                    <p className="text-center text-[10px] text-slate-400 py-6">No active vacancies listed in this category currently.</p>
                  );
                }
                return results.map(jb => (
                  <div key={jb.id} className="bg-slate-50 border border-slate-100 p-3 rounded-2xl space-y-2 text-xs">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-extrabold text-slate-800 text-xs leading-none">{jb.title}</h5>
                        <p className="text-[10px] font-bold text-slate-400 mt-1">{jb.companyName}</p>
                      </div>
                      <span className="bg-indigo-50 text-indigo-600 text-[9px] font-bold uppercase py-0.5 px-2 rounded-full font-mono">
                        {jb.salaryRange}
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-600 leading-normal">{jb.description}</p>

                    <div className="flex flex-wrap gap-1">
                      {jb.skillsRequired.map((sk, idx) => (
                        <span key={idx} className="bg-white border text-[8px] font-mono text-slate-500 py-0.5 px-1.5 rounded">
                          {sk}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-dashed border-slate-200 pt-2 flex justify-between items-center mt-2 font-mono text-[9px]">
                      <span className="text-slate-400">Liaison: {jb.postedBy}</span>
                      <button 
                        onClick={() => alert(`Simulated Application sent successfully for ${jb.title} at ${jb.companyName}! Employer will contact your registered mobile +91 ${currentUser.mobileNumber}`)}
                        className="bg-indigo-600 hover:bg-slate-900 text-white font-extrabold py-1 px-3 rounded-lg uppercase tracking-wider transition text-[9px]"
                      >
                        Apply Instantly
                      </button>
                    </div>
                  </div>
                ));
              })()}
            </div>

          </div>
        </div>
      )}

      {/* 5. Business Directory Popup */}
      {activeSubModal === 'businesses' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-3 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-amber-600 text-xs uppercase tracking-wide flex items-center">
                <Building className="mr-1.5" size={15} />
                <span>Featured Business & Crafts Registry</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            <p className="text-[10px] text-slate-500 leading-tight">Support local cottage units, weavers, and merchants. Promoting direct community transactions bypasses middleman costs.</p>

            <div className="flex space-x-2">
              <input 
                type="text" 
                placeholder="Search business name or products..." 
                value={bizSearch}
                onChange={(e) => setBizSearch(e.target.value)}
                className="flex-1 text-xs p-2 rounded-lg border border-slate-200 bg-slate-50"
              />
              <button 
                onClick={() => setFeaturedFilter(f => !f)}
                className={`px-3 py-1 rounded-lg text-[9px] font-bold ${featuredFilter ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-600'}`}
              >
                ★ Featured
              </button>
            </div>

            <div className="space-y-2 max-h-[200px] overflow-y-auto no-scrollbar select-none">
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
                    <p className="text-center text-[10px] text-slate-400 py-6">No businesses match the search criteria.</p>
                  );
                }

                return filtered.map(b => (
                  <div key={b.id} className="bg-white border border-slate-100 p-2.5 rounded-xl flex space-x-3.5 hover:border-slate-300 transition text-xs">
                    {b.logoUrl && (
                      <img 
                        src={b.logoUrl} 
                        alt="Logo" 
                        className="w-12 h-12 rounded-lg object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center leading-none">
                        <span className="font-extrabold text-slate-800 text-xs">{b.businessName}</span>
                        {b.isFeatured && <span className="text-[7px] bg-amber-50 text-amber-700 font-extrabold uppercase px-1 rounded">★ Featured</span>}
                      </div>
                      <p className="text-[10px] text-zinc-500">{b.category} • Location: {b.address}</p>
                      <p className="text-[10px] text-slate-600 font-sans italic">"{b.description}"</p>
                      
                      <div className="flex justify-between items-center pt-1 font-mono text-[9px]">
                        <span className="text-slate-400">Owner: {b.ownerName}</span>
                        <a 
                          href={`tel:${b.contactNumber}`} 
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`Contacting Business Owner ${b.ownerName} at +91 ${b.contactNumber}`);
                          }}
                          className="text-[#D62828] font-bold font-mono tracking-wide"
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
        </div>
      )}

      {/* 6. Fundraising & Donations Campaign Modal */}
      {activeSubModal === 'donations' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-3 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-rose-600 text-xs uppercase tracking-wide flex items-center">
                <HeartHandshake className="mr-1.5" size={15} />
                <span>Welfare direct Scholarship Trust</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            {donationSuccess ? (
              <div className="text-center p-6 space-y-2">
                <div className="bg-[#28A745]/10 text-[#28A745] h-10 w-10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart size={20} className="fill-[#28A745]" />
                </div>
                <h5 className="font-bold text-slate-800 text-xs">OFFICIAL DEPOSIT TRANSFERRED!</h5>
                <p className="text-[10px] text-slate-400 font-mono">Your transaction of ₹{donationAmount} finalized securely. Receipts generated for Tax Exemption certificates.</p>
              </div>
            ) : (
              <div className="space-y-4 text-xs select-none">
                <p className="text-[10px] text-slate-500 leading-normal">
                  Support localized, vetted campaigns directly tracked and audited on-platform. 100% of proceeds reach target beneficiaries.
                </p>

                {/* Campaigns selector cards */}
                <div className="space-y-2">
                  {campaigns.map(camp => (
                    <button
                      key={camp.id}
                      onClick={() => {
                        setSelectedCampaignId(camp.id);
                        setSelectedCampaignTitle(camp.title);
                      }}
                      className={`w-full text-left p-3 rounded-2xl border transition block space-y-1.5 ${
                        selectedCampaignId === camp.id ? 'border-[#D62828] bg-red-50/20' : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <h5 className="font-bold text-slate-800 text-[11px] leading-tight">
                        {language === 'en' ? camp.title : camp.titleTa}
                      </h5>
                      <div className="space-y-1 font-mono text-[9px]">
                        <div className="flex justify-between text-slate-500">
                          <span>Target: ₹{camp.targetAmount.toLocaleString()}</span>
                          <span className="font-bold text-[#D62828]">{Math.floor((camp.raisedAmount / camp.targetAmount) * 100)}% Gained</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#D62828] h-full" style={{ width: `${Math.floor((camp.raisedAmount / camp.targetAmount) * 100)}%` }}></div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedCampaignId && (
                  <div className="space-y-2 border-t border-slate-100 pt-2 select-none">
                    <p className="font-bold text-slate-700 text-[10px] uppercase font-mono">Select Donation Amount</p>
                    <div className="grid grid-cols-4 gap-2">
                      {[100, 500, 1000, 5000].map(amt => (
                        <button
                          key={amt}
                          onClick={() => setDonationAmount(amt)}
                          className={`py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                            donationAmount === amt ? 'bg-[#121212] text-[#FFC107]' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          ₹{amt}
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => handleMakeDonation(donationAmount)}
                      className="w-full bg-[#D62828] hover:bg-slate-900 py-2 rounded-xl text-white font-extrabold text-xs uppercase tracking-wider mt-2 transition"
                    >
                      Process UPI Welfare Transfer
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {/* 7. Educational Guidance Overlay */}
      {activeSubModal === 'training' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-3 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-emerald-700 text-xs uppercase tracking-wide flex items-center">
                <BookOpen className="mr-1.5" size={15} />
                <span>Scholarships & Career Academy</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            <p className="text-[10px] text-slate-500 leading-normal mb-2">Access free career seminars, language courses, and trust-funded high-school/college scholarships aimed at poverty alleviation.</p>

            <div className="space-y-4 select-none">
              {INITIAL_COURSES.map(course => (
                <div key={course.id} className="bg-slate-50 border border-slate-100 p-3 rounded-2xl space-y-2 text-xs">
                  <div className="flex justify-between items-start">
                    <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                      {course.type}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400">{course.duration}</span>
                  </div>

                  <h5 className="font-extrabold text-slate-800 text-xs leading-tight">
                    {language === 'en' ? course.title : course.titleTa}
                  </h5>

                  <p className="text-[10px] text-slate-600 leading-relaxed font-sans mt-1">{course.description}</p>
                  
                  <div className="bg-white p-1.5 rounded border border-slate-200/50 text-[9px] font-mono text-slate-500">
                    <p><strong>Eligibility:</strong> {course.eligibility}</p>
                    <p className="mt-0.5"><strong>Provider:</strong> {course.provider}</p>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button 
                      onClick={() => alert(`Simulated Registration to course: "${course.title}" completed. Details sent to registered email!`)}
                      className="bg-emerald-700 hover:bg-slate-900 text-white font-extrabold py-1 px-3 rounded-lg uppercase text-[9px] tracking-wider transition"
                    >
                      Register Live
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

      {/* 8. Referral & invitation code overlay */}
      {activeSubModal === 'referrals' && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl p-4 space-y-4 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-violet-700 text-xs uppercase tracking-wide flex items-center">
                <Award className="mr-1.5 text-violet-600" size={15} />
                <span>Referral Invite program</span>
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            <div className="text-center space-y-2 p-3 bg-violet-50 rounded-2xl border border-violet-100 select-none">
              <p className="text-[10px] text-violet-950 leading-relaxed">
                Invite friends and neighbors in your ward. Help expand the volunteer network to earn recognition badges and points on the statewide leaderboard!
              </p>

              <div>
                <span className="text-[8px] text-slate-400 uppercase font-mono block">YOUR EXCLUSIVE REFERRAL KEY</span>
                <div className="bg-[#121212] tracking-widest text-[#FFC107] font-mono text-sm py-2 px-6 rounded-xl font-black inline-block mt-1">
                  {currentUser.referralCode || "REG99X"}
                </div>
              </div>

              <button 
                onClick={() => {
                  navigator.clipboard.writeText(`Join SAIDAI IMRAN PUBLIC CONNECT! Register with my Referral Key: ${currentUser.referralCode}`);
                  alert('Referral Invite Link copied to clipboard!');
                }}
                className="bg-violet-700 hover:bg-violet-800 text-white font-bold text-[9px] uppercase tracking-wider py-1.5 px-4 rounded-xl transition"
              >
                Copy Invite Link
              </button>
            </div>

            {/* Top Recruiters list */}
            <div className="space-y-2 pt-2">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">SAIDAI IMRAN PUBLIC CONNECT VOLUNTEERS</h5>
              
              <div className="space-y-1.5 max-h-[140px] overflow-y-auto no-scrollbar">
                {VOLUNTEER_LEADERBOARD.map((usr, index) => (
                  <div key={index} className="bg-slate-50 p-2 rounded-xl flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2.5">
                      <span className="font-mono text-[10px] font-bold text-[#D62828]">#{index + 1}</span>
                      <img 
                        src={usr.avatar} 
                        alt="" 
                        className="w-7 h-7 rounded-full object-cover shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h6 className="font-bold text-slate-800 leading-none">{usr.name}</h6>
                        <p className="text-[8px] font-mono text-slate-400">Total Enrolls: {usr.tasksCount * 3}</p>
                      </div>
                    </div>

                    <span className="font-mono font-bold text-[#28A745] text-xs">+{usr.points} ★ Points</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 9. Ticket QR Code Overlay */}
      {activeSubModal === 'ticket-qr' && selectedTicketEventId && (
        <div className="absolute inset-0 bg-[#121212]/80 backdrop-blur-xs z-40 flex flex-col justify-end select-none">
          <div className="bg-white rounded-t-3xl p-4 space-y-4 max-h-[85%] overflow-y-auto no-scrollbar font-medium">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h4 className="font-display font-extrabold text-slate-800 text-xs uppercase tracking-wide">
                🇮🇳 Event Attendance Token
              </h4>
              <button onClick={() => setActiveSubModal('none')} className="text-slate-400 hover:text-slate-600 transition">
                <X size={18} />
              </button>
            </div>

            {(() => {
              const matchedEvt = events.find(e => e.id === selectedTicketEventId);
              if (!matchedEvt) return null;
              return (
                <div className="space-y-4 text-center select-none">
                  <div className="bg-slate-100 p-4 rounded-3xl inline-block border-2 border-brand-red select-none">
                    <QrCode size={140} className="text-zinc-950 mx-auto" />
                    <p className="text-[9px] font-mono mt-2 text-slate-500">SURVEY: {matchedEvt.qrCodeSurvey}</p>
                  </div>

                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-800 text-xs">
                      {language === 'en' ? matchedEvt.title : matchedEvt.titleTa}
                    </h5>
                    <p className="text-[10px] text-[#D62828] font-semibold font-mono">Date: {matchedEvt.date} • {matchedEvt.time}</p>
                    <p className="text-[10px] text-slate-500">Hold QR at Entrance checkin scanner for instant digital register marking.</p>
                  </div>

                  <button 
                    onClick={() => {
                      alert('Pass Ticket PNG saved to local photos storage successfully!');
                      setActiveSubModal('none');
                    }}
                    className="w-full bg-[#121212] hover:bg-brand-red py-2 text-white font-bold uppercase text-[9px] tracking-wider rounded-xl transition flex items-center justify-center space-x-1"
                  >
                    <Download size={12} />
                    <span>Save Ticket receipt To Devices</span>
                  </button>
                </div>
              );
            })()}

          </div>
        </div>
      )}

    </div>
  );
}
