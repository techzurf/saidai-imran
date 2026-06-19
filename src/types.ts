/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Language Options
export type Language = 'en' | 'ta';

// Hierarchy Roles
export enum UserRole {
  SUPER_ADMIN = 'Super Admin',
  STATE_COORDINATOR = 'State Coordinator',
  DISTRICT_COORDINATOR = 'District Coordinator',
  CONSTITUENCY_COORDINATOR = 'Constituency Coordinator',
  WARD_COORDINATOR = 'Ward Coordinator',
  AREA_VOLUNTEER = 'Area Volunteer',
  MEMBER = 'Member',
}

// User Profile Entity
export interface UserProfile {
  id: string;
  fullName: string;
  mobileNumber: string;
  email: string;
  gender: string;
  dob: string;
  bloodGroup: string;
  occupation: string;
  address: string;
  district: string;
  constituency: string;
  wardPanchayat: string;
  profilePhoto: string;
  role: UserRole;
  referralCode: string;
  referredBy?: string;
  createdAt: string;
}

// Membership Entity
export interface Membership {
  id: string;
  userId: string;
  status: 'Active' | 'Expired' | 'Pending_Payment';
  membershipId: string;
  joinedDate: string;
  expiryDate: string;
  paymentStatus: 'Paid' | 'Unpaid';
  feePaid: number;
}

// Membership Payment Transaction
export interface MembershipPayment {
  id: string;
  userId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: string;
  transactionId: string;
  status: 'Success' | 'Failed';
  receiptNo: string;
}

// Announcement / News Entity
export interface Announcement {
  id: string;
  title: string;
  titleTa: string;
  content: string;
  contentTa: string;
  category: 'Welfare' | 'Press' | 'District' | 'Leadership';
  imageUrl?: string;
  youtubeUrl?: string;
  createdAt: string;
  districtName?: string;
}

// Event Entity
export interface EventEntity {
  id: string;
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  date: string;
  time: string;
  location: string;
  locationTa: string;
  category: 'Meeting' | 'Medical Camp' | 'Blood Donation' | 'Youth' | 'Women' | 'Education';
  registeredCount: number;
  qrCodeSurvey?: string;
}

// Event Registration
export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  registeredAt: string;
  attended: boolean;
  attendanceMarkedAt?: string;
  feedback?: string;
}

// Volunteer Profile
export interface Volunteer {
  id: string;
  userId: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  points: number;
  skills: string[];
  tasksCompleted: number;
  createdAt: string;
}

// Volunteer Task
export interface VolunteerTask {
  id: string;
  title: string;
  titleTa: string;
  description: string;
  assignedTo?: string; // Volunteer ID
  assignedToName?: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  pointsValue: number;
  dueDate: string;
}

// Grievance / Public Complaint
export interface Grievance {
  id: string;
  complaintNumber: string;
  userId: string;
  userName: string;
  userMobile: string;
  category: 'Road' | 'Water' | 'Government Services' | 'Welfare Request' | 'Suggestion';
  title: string;
  description: string;
  photoUrl?: string;
  status: 'Submitted' | 'In Progress' | 'Resolved';
  adminResponse?: string;
  district: string;
  constituency: string;
  createdAt: string;
}

// Job Entity
export interface Job {
  id: string;
  title: string;
  companyName: string;
  category: 'IT' | 'Construction' | 'Retail' | 'Education' | 'Hospitality' | 'Driver/Delivery' | 'Welfare/NGO';
  location: string;
  skillsRequired: string[];
  salaryRange: string;
  description: string;
  postedBy: string;
  contactNumber: string;
  createdAt: string;
}

// Job Application
export interface JobApplication {
  id: string;
  jobId: string;
  userId: string;
  userName: string;
  userMobile: string;
  userEmail: string;
  appliedAt: string;
  status: 'Applied' | 'Review' | 'Offered' | 'Rejected';
}

// Business Listing
export interface Business {
  id: string;
  businessName: string;
  category: 'General Store' | 'Hotel/Restaurant' | 'Textiles' | 'Medical' | 'Services' | 'Electronics';
  ownerName: string;
  contactNumber: string;
  address: string;
  district: string;
  isFeatured: boolean;
  logoUrl?: string;
  description: string;
}

// Blood Donor Entity
export interface BloodDonor {
  id: string;
  userId: string;
  fullName: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';
  mobileNumber: string;
  district: string;
  lastDonated?: string;
  isAvailable: boolean;
}

// Donation Campaign Entity
export interface Campaign {
  id: string;
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  targetAmount: number;
  raisedAmount: number;
  imageUrl?: string;
  isActive: boolean;
  createdAt: string;
}

// Individual Donation transaction
export interface Donation {
  id: string;
  campaignId: string;
  campaignTitle: string;
  donorName: string;
  amount: number;
  paymentDate: string;
  receiptNumber: string;
}

// Referral record
export interface Referral {
  id: string;
  referrerId: string;
  referredId: string;
  referredName: string;
  status: 'Signed Up' | 'Active Member';
  pointsAwarded: number;
  createdAt: string;
}

// Media Item
export interface MediaItem {
  id: string;
  type: 'Photo' | 'Video' | 'Poster' | 'Document';
  title: string;
  url: string;
  thumbnailUrl?: string;
  createdAt: string;
}

// Geography Master Data
export interface DistrictData {
  id: string;
  name: string;
  constituencies: string[];
}

// Educational Scholarships / Training Row
export interface TrainingCourse {
  id: string;
  title: string;
  titleTa: string;
  provider: string;
  duration: string;
  type: 'Scholarship' | 'Skill Training' | 'Career Guidance';
  eligibility: string;
  description: string;
  status: 'Open' | 'Ongoing' | 'Closed';
}

// Volunteer points statistics
export interface LeaderboardRow {
  name: string;
  district: string;
  tasksCount: number;
  points: number;
  avatar: string;
}

