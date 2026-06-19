/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  DistrictData, 
  Announcement, 
  EventEntity, 
  VolunteerTask, 
  Job, 
  Business, 
  BloodDonor, 
  Campaign, 
  MediaItem,
  UserRole,
  UserProfile,
  TrainingCourse,
  LeaderboardRow
} from './types';

// Tamil Nadu Districts and Constituencies Master Data
export const TAMIL_NADU_GEOGRAPHY: DistrictData[] = [
  {
    id: 'chennai',
    name: 'Chennai',
    constituencies: ['Mylapore', 'Velachery', 'Alandur', 'Harbour', 'Royapuram', 'Chepauk-Thiruvallikeni', 'Thiru-Vi-Ka-Nagar']
  },
  {
    id: 'madurai',
    name: 'Madurai',
    constituencies: ['Madurai North', 'Madurai South', 'Madurai Central', 'Madurai East', 'Madurai West', 'Melur', 'Thirumangalam']
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    constituencies: ['Coimbatore North', 'Coimbatore South', 'Singanallur', 'Kavundampalayam', 'Thondamuthur', 'Mettupalayam']
  },
  {
    id: 'trichy',
    name: 'Tiruchirappalli (Trichy)',
    constituencies: ['Trichy West', 'Trichy East', 'Srirangam', 'Tiruverumbur', 'Manapparai', 'Musiri']
  },
  {
    id: 'salem',
    name: 'Salem',
    constituencies: ['Salem North', 'Salem South', 'Salem West', 'Edappadi', 'Mettur', 'Omalur', 'Yercaud']
  },
  {
    id: 'tirunelveli',
    name: 'Tirunelveli',
    constituencies: ['Tirunelveli', 'Palayamkottai', 'Ambasamudram', 'Radhapuram', 'Nanguneri']
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    constituencies: ['Thanjavur', 'Kumbakonam', 'Pattukkottai', 'Orathanadu', 'Thiruvaiyaru']
  }
];

// Initial Demographics and Admin/Member Mock Accounts
export const MOCK_USERS: UserProfile[] = [
  {
    id: 'usr-001',
    fullName: 'Thiru. K. Rajendran',
    mobileNumber: '9876543210',
    email: 'rajendran.state@saidaiimran.org',
    gender: 'Male',
    dob: '1978-04-12',
    bloodGroup: 'O+',
    occupation: 'Social Worker & Legal Consultant',
    address: '24, Gandhi Street, Alwarpet, Chennai',
    district: 'Chennai',
    constituency: 'Mylapore',
    wardPanchayat: 'Ward 122',
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    role: UserRole.STATE_COORDINATOR,
    referralCode: 'TNSTATE01',
    createdAt: '2025-01-10T10:00:00Z'
  },
  {
    id: 'usr-002',
    fullName: 'Senthamizhan S.',
    mobileNumber: '9123456789',
    email: 'senthamilan.m@gmail.com',
    gender: 'Male',
    dob: '1995-08-25',
    bloodGroup: 'B+',
    occupation: 'Software Engineer',
    address: '15A, Nehru Street, Anna Nagar, Madurai',
    district: 'Madurai',
    constituency: 'Madurai Central',
    wardPanchayat: 'Ward 45',
    profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    role: UserRole.MEMBER,
    referralCode: 'SMZ95B',
    referredBy: 'TNSTATE01',
    createdAt: '2025-05-15T14:30:00Z'
  },
  {
    id: 'usr-003',
    fullName: 'Kavitha Ramasamy',
    mobileNumber: '9988776655',
    email: 'kavitha.v@saidaiimran.org',
    gender: 'Female',
    dob: '1987-11-03',
    bloodGroup: 'A+',
    occupation: 'High School Teacher',
    address: '88, Periyar High Road, Coimbatore',
    district: 'Coimbatore',
    constituency: 'Coimbatore South',
    wardPanchayat: 'Ward 12',
    profilePhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    role: UserRole.DISTRICT_COORDINATOR,
    referralCode: 'CBEKAV87',
    createdAt: '2025-01-20T09:15:00Z'
  }
];

// Initial News & Announcements
export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'news-1',
    title: 'Free Mega Medical & Eye Camp in Madurai central on coming Sunday',
    titleTa: 'வருகிற ஞாயிற்றுக்கிழமை மதுரையில் இலவச மெகா மருத்துவ மற்றும் கண் சிகிச்சை முகாம்',
    content: 'An independent welfare coalition organized by our leadership team is bringing specialists from leading multi-specialty hospitals to Madurai Central. Features free consultations, cardiac checks, eye screenings, and pediatric support. Free medicine packets and lens corrective prescriptions will be provided.',
    contentTa: 'நமது தலைமை குழு ஏற்பாடு செய்துள்ள இந்த இலவச மருத்துவ முகாமிற்கு முன்னணி மருத்துவமனைகளின் சிறப்பு மருத்துவர்கள் வருகை தருகின்றனர். இலவச இருதய பரிசோதனை, கண் பரிசோதனை மற்றும் பச்சிளம் குழந்தைகள் பரிசோதனை ஆகியவை இங்கு செய்யப்படும். மருந்துகள் இலவசமாக வழங்கப்படும்.',
    category: 'Welfare',
    imageUrl: 'https://images.unsplash.com/photo-1504817342594-53a06065c1f2?w=600',
    createdAt: '2026-06-17T09:00:00Z'
  },
  {
    id: 'news-2',
    title: 'Public Statement: Independent People Movement to Support local Artisans',
    titleTa: 'அறிக்கை: உள்ளூர் கைவினைஞர்களை ஆதரிக்கும் மக்கள் இயக்கம்',
    content: 'Our public movement leader announced a dedicated local marketing workspace and direct distribution initiative for community potters and handloom weavers across Tamil Nadu. This bypasses structural middlemen to increase weavers margins by up to 45%.',
    contentTa: 'நமது பொது நல இயக்கத் தலைவர், தமிழ்நாட்டின் கைத்தறி நெசவாளர்கள் மற்றும் மண்பாண்ட தொழிலாளர்களுக்கு நேரடி உற்பத்தி சந்தை மற்றும் விற்பனை தளத்தை ஏற்படுத்தித் தர திட்டமிட்டுள்ளார். இதன் மூலம் இடைத்தரகர்கள் இல்லாமல் 45% கூடுதல் லாபம் கிடைக்கும்.',
    category: 'Leadership',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600',
    createdAt: '2026-06-15T15:30:00Z'
  },
  {
    id: 'news-3',
    title: 'Constituency Outreach: Clean Drinking Water Tank Installed in Trichy Ward 5',
    titleTa: 'தொகுதி நலப்பணி: திருச்சி 5-வது வார்டில் தூய்மையான குடிநீர் சுத்திகரிப்பு நிலையம் திறப்பு',
    content: 'Addressing long-term chemical impurity issues, area volunteers successfully completed the setup of an independent RO purification water station. This facility will deliver 10,000 liters of pristine drinking water daily to 400 nearby households without tax burdens.',
    contentTa: 'குடிநீர் அசுத்தமாக இருப்பதாக பகுதி மக்கள் விடுத்த கோரிக்கையை ஏற்று, பகுதி தன்னார்வலர்கள் மூலம் தூய குடிநீர் சுத்திகரிப்பு சுத்திகரிப்பு நிலையம் அமைக்கப்பட்டுள்ளது. இதன் மூலம் நாளொன்றுக்கு 10,000 லிட்டர் குடிநீர் 400 குடும்பங்களுக்கு இலவசமாக சென்றடையும்.',
    category: 'District',
    districtName: 'Trichy',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
    createdAt: '2026-06-12T11:00:00Z'
  }
];

// Initial Welfare and Leadership Events
export const INITIAL_EVENTS: EventEntity[] = [
  {
    id: 'evt-1',
    title: 'Mega Blood Donation Drive',
    titleTa: 'மெகா இரத்த தான முகாம்',
    description: 'Let us save lives! An independent initiative conducted partnering with the regional government blood bank. Register, donate blood, and earn verified organization blood donor badges.',
    descriptionTa: 'உயிர்களைக் காப்போம்! அரசு இரத்த வங்கியுடன் இணைந்து நடத்தப்படும் இரத்த தான முகாம். தானம் செய்து தன்னார்வலர் சான்றிதழைப் பெற்றுக்கொள்ளுங்கள்.',
    date: '2026-06-25',
    time: '09:00 AM - 03:00 PM',
    location: 'Welfare Centre Hall, Mylapore, Chennai',
    locationTa: 'மக்கள் நல மைய அரங்கு, மயிலாப்பூர், சென்னை',
    category: 'Blood Donation',
    registeredCount: 148,
    qrCodeSurvey: 'SURVEY-BD-MYL-2026'
  },
  {
    id: 'evt-2',
    title: 'Skill Development & Career Guidance Seminar',
    titleTa: 'திறன் மேம்பாடு மற்றும் தொழில் வழிகாட்டுதல் கருத்தரங்கம்',
    description: 'Expert guidance for unemployed youth, preparing resumes, learning artificial intelligence prompt engineering basics, and interviewing techniques to land corporate roles.',
    descriptionTa: 'வேலைதேடும் இளைஞர்களுக்கான நிபுணர்களின் ஆலோசனை, நேர்காணல் எதிர்கொள்ளும் முறைகள் மற்றும் பயோடேட்டா தயாரித்தல் பயிற்சி.',
    date: '2026-07-02',
    time: '10:00 AM - 01:00 PM',
    location: 'Youth Academy Auditorium, Central Madurai',
    locationTa: 'இளைஞர் பயிலரங்க அரங்கம், மதுரை மத்திய பகுதி',
    category: 'Education',
    registeredCount: 89,
    qrCodeSurvey: 'SURVEY-CDG-MDU-2026'
  }
];

// Initial Volunteer Tasks
export const INITIAL_VOLUNTEER_TASKS: VolunteerTask[] = [
  {
    id: 'task-1',
    title: 'Primary Census of Welfare Needs in Ward 12',
    titleTa: 'வார்டு 12-ல் நலத்திட்ட தேவைகளுக்கான முதன்மை கணக்கெடுப்பு',
    description: 'Visit the resident sectors near Velachery ward outskirts, collect feedback regarding central drain cleaning, street lights, and note down senior citizens who need free monthly medications.',
    status: 'Pending',
    pointsValue: 150,
    dueDate: '2026-06-30'
  },
  {
    id: 'task-2',
    title: 'Medical Camp Crowd Regulation',
    titleTa: 'மருத்துவ முகாம் கூட்ட நெறிமுறை ஒழுங்குபடுத்துதல்',
    description: 'Assist doctors, guide elderly attendees, and distribute token numbers at the Madurai Medical Camp registration counter next Sunday.',
    assignedTo: 'usr-002',
    assignedToName: 'Senthamizhan S.',
    status: 'In Progress',
    pointsValue: 200,
    dueDate: '2026-06-21'
  }
];

// Volunteer Leaderboard Mock Data (Points)
export const VOLUNTEER_LEADERBOARD: LeaderboardRow[] = [
  { name: 'Karthick Pandian', district: 'Madurai', tasksCount: 18, points: 2650, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100' },
  { name: 'Anitha Selvam', district: 'Chennai', tasksCount: 14, points: 2100, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100' },
  { name: 'Ravi Teja', district: 'Coimbatore', tasksCount: 12, points: 1850, avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100' },
  { name: 'Meera Krishnan', district: 'Trichy', tasksCount: 11, points: 1700, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100' }
];

// Initial Grievance/Complaint Log
export const INITIAL_GRIEVANCES = (): any[] => [
  {
    id: 'gri-1',
    complaintNumber: 'PM-GRI-2026-001',
    userId: 'usr-002',
    userName: 'Senthamizhan S.',
    userMobile: '9123456789',
    category: 'Road',
    title: 'Deep potholes on Periyar main bypass road causing scooter accidents',
    description: 'There are three successive severe potholes near the local tea stall corner. Two citizens fell off their scooters yesterday after dark. We need urgent brick filling and warning boards.',
    status: 'In Progress',
    adminResponse: 'Assigned to Ward Coordinator Ramesh. Area volunteer visited and has temporary filled the zone with blue metal gravel on June 17. Permanent municipal follow-up in progress.',
    district: 'Madurai',
    constituency: 'Madurai Central',
    photoUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=500',
    createdAt: '2026-06-16T11:20:00Z'
  },
  {
    id: 'gri-2',
    complaintNumber: 'PM-GRI-2026-002',
    userId: 'usr-002',
    userName: 'Senthamizhan S.',
    userMobile: '9123456789',
    category: 'Water',
    title: 'Contaminated brown water supply for 4 days in housing unit block C',
    description: 'Drinking water is emanating with a heavy sewer odor and look brownish. Requesting drinking water truck and pipeline leakage inspection.',
    status: 'Submitted',
    district: 'Madurai',
    constituency: 'Madurai Central',
    createdAt: '2026-06-18T08:45:00Z'
  }
];

// Initial Jobs for Job Portal
export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Logistics Supervisor',
    companyName: 'Tamil Logistics Express Ltd',
    category: 'Driver/Delivery',
    location: 'Guindy Industrial Estate, Chennai',
    skillsRequired: ['Inventory Control', 'Coordination', 'Fluent Tamil', 'Excel'],
    salaryRange: '₹18,000 - ₹24,000 per month',
    description: 'Supervising localized sorting hubs, coordinating with regional drivers, maintaining inward-outing registers, and dispatch reporting. High potential for promotion.',
    postedBy: 'Chennai Employment Liaison Cell',
    contactNumber: '9440011222',
    createdAt: '2026-06-16T14:00:00Z'
  },
  {
    id: 'job-2',
    title: 'Technical Support Executive',
    companyName: 'Siva Tech Solvers',
    category: 'IT',
    location: 'Saravanampatti, Coimbatore',
    skillsRequired: ['Basic Computers', 'Excellent Communication', 'Problem Solving'],
    salaryRange: '₹15,000 - ₹22,000 per month',
    description: 'Answering basic customer software queries regarding invoices and service tickets. Free 1-month training provided by Siva Tech with salary.',
    postedBy: 'Youth Skill Cell Coordinator',
    contactNumber: '9440011333',
    createdAt: '2026-06-17T10:30:00Z'
  },
  {
    id: 'job-3',
    title: 'Assistant Retail Cashier',
    companyName: 'Murugan Supermarket Group',
    category: 'Retail',
    location: 'East Veli Street, Madurai',
    skillsRequired: ['Numerical speed', 'Honesty', 'Tamil speaking'],
    salaryRange: '₹12,000 - ₹15,000 per month',
    description: 'Scanning bar codes, generating bills, balancing cash drawer balances at end of shift. Direct employee discounts on monthly groceries.',
    postedBy: 'Self-Help Group Coordinator',
    contactNumber: '9440011444',
    createdAt: '2026-06-18T09:00:00Z'
  }
];

// Initial Business Listings
export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'biz-1',
    businessName: 'Sri Balaji Handloom & Sarees',
    category: 'Textiles',
    ownerName: 'V. Sadasivam',
    contactNumber: '9845011223',
    address: '14, Car Street, Kanchipuram',
    district: 'Chennai',
    isFeatured: true,
    logoUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=200',
    description: 'Genuine pure mulberry silk sarees made directly by traditional weaver families. Buy direct to save 30% from showroom prices!'
  },
  {
    id: 'biz-2',
    businessName: 'Murugan Traditional Organic Mess',
    category: 'Hotel/Restaurant',
    ownerName: 'M. Pandian',
    contactNumber: '9845022334',
    address: '42, West Tower Street, Madurai',
    district: 'Madurai',
    isFeatured: true,
    logoUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200',
    description: 'Traditional wood-fired cooking. Healthy organic cold pressed oils used, famous for traditional herbal Rasam and healthy native millet Dosas.'
  },
  {
    id: 'biz-3',
    businessName: 'Apex Electricals Repair & Plumbing',
    category: 'Services',
    ownerName: 'K. Vetrivel',
    contactNumber: '9845033445',
    address: '8, Trichy Road, Srirangam, Trichy',
    district: 'Trichy',
    isFeatured: false,
    description: 'All household wiring, circuit breaker replacements, water pump fixes. 24/7 emergency repair support provided across Srirangam.'
  }
];

// Initial Blood Donors Directory
export const INITIAL_BLOOD_DONORS: BloodDonor[] = [
  { id: 'don-1', userId: 'usr-002', fullName: 'Senthamizhan S.', bloodGroup: 'B+', mobileNumber: '9123456789', district: 'Madurai', isAvailable: true, lastDonated: '2026-03-10' },
  { id: 'don-2', userId: 'usr-001', fullName: 'Thiru. K. Rajendran', bloodGroup: 'O+', mobileNumber: '9876543210', district: 'Chennai', isAvailable: true, lastDonated: '2026-01-15' },
  { id: 'don-3', userId: 'usr-don-1', fullName: 'Gokul Ramakrishnan', bloodGroup: 'AB+', mobileNumber: '9443211223', district: 'Madurai', isAvailable: true, lastDonated: '2026-04-05' },
  { id: 'don-4', userId: 'usr-don-2', fullName: 'Ayesha Tarnum', bloodGroup: 'O-', mobileNumber: '9443211224', district: 'Coimbatore', isAvailable: true },
  { id: 'don-5', userId: 'usr-don-3', fullName: 'Rajeswari Muthu', bloodGroup: 'A-', mobileNumber: '9443211225', district: 'Trichy', isAvailable: false, lastDonated: '2026-06-01' }
];

// Initial Welfare Crowdfund/Donation Campaigns
export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: 'camp-1',
    title: 'Support Education of Children of Deceased Handloom Weavers',
    titleTa: 'மறைந்த கைத்தறி நெசவாளர் குடும்பக் குழந்தைகளின் கல்வி உதவித்தொகை',
    description: 'Raising direct scholarships for 15 deserving children who lost their primary earning father. Covers annual state school books, uniform kits, and tuition fees directly audited with transparent receipt logs.',
    descriptionTa: 'நெசவாளர் குடும்பங்களைச் சேர்ந்த 15 மாணவர்களின் கல்விக் கட்டணம் மற்றும் கல்வி உபகரணங்கள் வாங்குவதற்கான முழுமையான நிதி உதவி.',
    targetAmount: 300000,
    raisedAmount: 185000,
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600',
    isActive: true,
    createdAt: '2026-06-01T08:00:00Z'
  },
  {
    id: 'camp-2',
    title: 'Urgent Drinking Water Tank Construction for Salem Rural Ward 3',
    titleTa: 'சேலம் கிராமப்புற வார்டு 3-ல் அவசர குடிநீர் தொட்டி கட்டுமானப் பணி',
    description: 'Building a high-capacity concrete water storage unit to support drought-vulnerable small-scale farming settlements where corporate pipes have not reached yet.',
    descriptionTa: 'வறட்சியால் பாதிக்கப்பட்டுள்ள சேலம் கிராமப்புற பகுதி மக்களின் பயன்பாட்டிற்காக புதிய கான்கிரீட் குடிநீர் தொட்டி அமைக்கும் பணி.',
    targetAmount: 200000,
    raisedAmount: 45000,
    imageUrl: 'https://images.unsplash.com/photo-1541944743827-e04aa6427c33?w=600',
    isActive: true,
    createdAt: '2026-06-10T09:30:00Z'
  }
];

// Educational Scholarships and Training
export const INITIAL_COURSES: TrainingCourse[] = [
  {
    id: 'course-1',
    title: 'Higher Secondary Talent Scholarship 2026',
    titleTa: 'முதுகலை திறனாய்வு கல்வி உதவித்தொகை 2026',
    provider: 'Leader Welfare Direct Trust',
    duration: '1 Year Support',
    type: 'Scholarship',
    eligibility: 'TN State Syllabus, Marks above 85% in Class 10th',
    description: 'Provides a monthly stipend of ₹1,500 and free access to custom competitive engineering/medical entrance prep test channels.',
    status: 'Open'
  },
  {
    id: 'course-2',
    title: 'Tally & Computer Accounting Basics Certificate',
    titleTa: 'Tally மற்றும் கணினி கணக்கியல் சான்றிதழ் பயிற்சி',
    provider: 'District Resource Development Cell',
    duration: '6 Weeks (Alternate Evenings)',
    type: 'Skill Training',
    eligibility: 'Unemployed Graduates or College Students',
    description: 'Complete hands-on software training on GST files, credit ledger accounts, and bank reconciliation formats.',
    status: 'Open'
  },
  {
    id: 'course-3',
    title: 'Electric Hybrid Vehicle Repair & Assembly Workshop',
    titleTa: 'மின்சார வாகன பழுதுநீக்குதல் மற்றும் அசெம்பிளி பயிற்சி',
    provider: 'Green Energy Cooperative',
    duration: '2 Days Intense Program',
    type: 'Skill Training',
    eligibility: 'ITI and Diploma students/candidates looking for jobs',
    description: 'Learn diagnostics of lithium-ion battery packs, electric motors, speed controllers, and general wire fault isolation.',
    status: 'Open'
  }
];

// Media Center Items
export const INITIAL_MEDIA: MediaItem[] = [
  { id: 'm-1', type: 'Poster', title: 'Free Medical Camp June 21 Announcement Poster', url: 'https://images.unsplash.com/photo-1504817342594-53a06065c1f2?w=600', thumbnailUrl: 'https://images.unsplash.com/photo-1504817342594-53a06065c1f2?w=150', createdAt: '2026-06-15T09:00:00Z' },
  { id: 'm-2', type: 'Document', title: 'Rules of Membership Code of Conduct 2026 PDF', url: '#', createdAt: '2026-01-01T10:00:00Z' },
  { id: 'm-3', type: 'Photo', title: 'Welfare Water RO Station Inauguration Trichy', url: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600', thumbnailUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=150', createdAt: '2026-06-12T11:30:00Z' }
];

// Interactive Copyable SQL Database Schema Generator
export const SUPABASE_SQL_SCHEMA = `-- ==========================================
-- SUPABASE DATABASE SCHEMA INITIALIZATION SCRIPT
-- Organization: People's Welfare, Leadership & Membership
-- Generation Date: 2026-06-19
-- ==========================================

-- Enable Row Level Security (RLS) and custom modules
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ROLES & PERMISSIONS DEFINITION
CREATE TYPE user_role_enum AS ENUM (
  'Super Admin',
  'State Coordinator',
  'District Coordinator',
  'Constituency Coordinator',
  'Ward Coordinator',
  'Area Volunteer',
  'Member'
);

-- 2. GEOGRAPHICAL REGIONS
CREATE TABLE districts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  state VARCHAR(100) DEFAULT 'Tamil Nadu'
);

CREATE TABLE constituencies (
  id SERIAL PRIMARY KEY,
  district_id INT REFERENCES districts(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  UNIQUE(district_id, name)
);

CREATE TABLE wards (
  id SERIAL PRIMARY KEY,
  constituency_id INT REFERENCES constituencies(id) ON DELETE CASCADE,
  ward_number_name VARCHAR(100) NOT NULL
);

-- 3. CORE USERS SYSTEM
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name VARCHAR(150) NOT NULL,
  mobile_number VARCHAR(15) UNIQUE NOT NULL,
  email VARCHAR(150),
  gender VARCHAR(10),
  dob DATE,
  blood_group VARCHAR(5),
  occupation VARCHAR(100),
  address TEXT,
  district VARCHAR(100) NOT NULL,
  constituency VARCHAR(100),
  ward_panchayat VARCHAR(100),
  profile_photo_url TEXT,
  role user_role_enum DEFAULT 'Member',
  referral_code VARCHAR(20) UNIQUE NOT NULL,
  referred_by VARCHAR(20) REFERENCES users(referral_code) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. MEMBERSHIP DETAILS
CREATE TABLE memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  membership_id VARCHAR(50) UNIQUE NOT NULL,
  status VARCHAR(20) CHECK (status IN ('Active', 'Expired', 'Pending_Payment')) DEFAULT 'Pending_Payment',
  joined_date DATE,
  expiry_date DATE,
  payment_status VARCHAR(20) CHECK (payment_status IN ('Paid', 'Unpaid')) DEFAULT 'Unpaid',
  fee_paid NUMERIC(10, 2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. MEMBERSHIP PAYMENTS
CREATE TABLE membership_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  amount NUMERIC(10, 2) DEFAULT 500.00 NOT NULL,
  payment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  payment_method VARCHAR(50) DEFAULT 'Razorpay UPI',
  transaction_id VARCHAR(100) UNIQUE NOT NULL,
  status VARCHAR(20) CHECK (status IN ('Success', 'Failed')) DEFAULT 'Success',
  receipt_no VARCHAR(100) UNIQUE NOT NULL
);

-- 6. ANNOUNCEMENTS / NEWS
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  title_ta VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  content_ta TEXT NOT NULL,
  category VARCHAR(50) CHECK (category IN ('Welfare', 'Press', 'District', 'Leadership')),
  image_url TEXT,
  district_name VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. EVENT MANAGEMENT
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  title_ta VARCHAR(255) NOT NULL,
  description TEXT,
  description_ta TEXT,
  event_date DATE NOT NULL,
  event_time VARCHAR(100),
  location VARCHAR(255) NOT NULL,
  location_ta VARCHAR(255),
  category VARCHAR(50) CHECK (category IN ('Meeting', 'Medical Camp', 'Blood Donation', 'Youth', 'Women', 'Education')),
  registered_count INT DEFAULT 0,
  qr_code_survey VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE event_registrations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  attended BOOLEAN DEFAULT FALSE,
  attendance_marked_at TIMESTAMP WITH TIME ZONE,
  feedback TEXT,
  UNIQUE(event_id, user_id)
);

-- 8. VOLUNTEER SYSTEM
CREATE TABLE volunteers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) CHECK (status IN ('Pending', 'Approved', 'Rejected')) DEFAULT 'Pending',
  points INT DEFAULT 0,
  skills TEXT[],
  tasks_completed INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE volunteer_tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  title_ta VARCHAR(255) NOT NULL,
  description TEXT,
  assigned_to_volunteer UUID REFERENCES volunteers(id) ON DELETE SET NULL,
  status VARCHAR(20) CHECK (status IN ('Pending', 'In Progress', 'Completed')) DEFAULT 'Pending',
  points_value INT DEFAULT 100,
  due_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. GRIEVANCES (PUBLIC COMPLAINTS)
CREATE TABLE grievances (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  complaint_number VARCHAR(100) UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category VARCHAR(50) CHECK (category IN ('Road', 'Water', 'Government Services', 'Welfare Request', 'Suggestion')),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  photo_url TEXT,
  status VARCHAR(20) CHECK (status IN ('Submitted', 'In Progress', 'Resolved')) DEFAULT 'Submitted',
  admin_response TEXT,
  district VARCHAR(100) NOT NULL,
  constituency VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. JOB BOARD
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  category VARCHAR(50),
  location VARCHAR(255) NOT NULL,
  skills_required TEXT[],
  salary_range VARCHAR(100),
  description TEXT,
  posted_by VARCHAR(150),
  contact_number VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE job_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_id UUID REFERENCES jobs(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  applied_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) CHECK (status IN ('Applied', 'Review', 'Offered', 'Rejected')) DEFAULT 'Applied'
);

-- 11. LOCAL BUSINESS DIRECTORY
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  owner_name VARCHAR(150),
  contact_number VARCHAR(20),
  address TEXT,
  district VARCHAR(100),
  is_featured BOOLEAN DEFAULT FALSE,
  logo_url TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. BLOOD DONORS FOR EMERGENCY NETWORKS
CREATE TABLE blood_donors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(150) NOT NULL,
  blood_group VARCHAR(10) NOT NULL,
  mobile_number VARCHAR(15) NOT NULL,
  district VARCHAR(100) NOT NULL,
  last_donated DATE,
  is_available BOOLEAN DEFAULT TRUE
);

-- 13. DONATIONS & SOCIAL CAMPAIGNS
CREATE TABLE campaigns (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  title_ta VARCHAR(255) NOT NULL,
  description TEXT,
  description_ta TEXT,
  target_amount NUMERIC(12, 2) NOT NULL,
  raised_amount NUMERIC(12, 2) DEFAULT 0.00,
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE donations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
  donor_name VARCHAR(150) NOT NULL,
  amount NUMERIC(10, 2) NOT NULL,
  payment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  receipt_number VARCHAR(100) UNIQUE NOT NULL
);

-- 14. REFERRALS LOGS
CREATE TABLE referrals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  referrer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  referred_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  points_awarded INT DEFAULT 50,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 15. MEDIA GALLERY CONTENT
CREATE TABLE media_gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(20) CHECK (type IN ('Photo', 'Video', 'Poster', 'Document')),
  title VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row level security (RLS) policies on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Everyone can read users profiles for solidarity" 
  ON users FOR SELECT USING (true);

CREATE POLICY "Users can only update their own profile" 
  ON users FOR UPDATE USING (auth.uid() = id);
`;
