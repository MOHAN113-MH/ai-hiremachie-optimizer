export type Plan = 'free' | 'pro' | 'premium';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  plan: Plan;
  usageCount: number;
  stripeCustomerId?: string;
  subscriptionId?: string;
  role?: string;
  country?: string;
  currency?: string;
  updatedAt?: string;
}

export interface Resume {
  id: string;
  userId: string;
  fileName?: string;
  fileUrl?: string;
  extractedText?: string;
  type: 'upload' | 'builder';
  builderData?: ResumeBuilderData;
  createdAt: string;
}

export interface CoverLetterData {
  recipient: string;
  date: string;
  salutation: string;
  body: string;
  closing: string;
  signature: string;
}

export interface ResumeBuilderData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    logoUrl?: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  coverLetter?: CoverLetterData;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Education {
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  name: string;
  description: string;
  link?: string;
}

export interface AnalysisResult {
  id: string;
  userId: string;
  resumeId: string;
  jobDescription: string;
  atsScore: number;
  missingKeywords: string[];
  weakAreas: string[];
  improvements: string[];
  rewrittenBullets: string[];
  optimizedResume: string;
  createdAt: string;
}
