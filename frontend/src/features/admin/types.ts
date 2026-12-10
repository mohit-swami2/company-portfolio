export type AdminTab =
  | "dashboard"
  | "projects"
  | "developers"
  | "reviews"
  | "about"
  | "social"
  | "queries"
  | "theme"
  | "hero"
  | "analytics";

export type ToastType = "success" | "error";

export type ToastItem = {
  id: string;
  type: ToastType;
  text: string;
  durationMs?: number;
};

export type StatusFilter = "all" | string;

export type ProjectRecord = {
  _id: string;
  name: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  liveLink?: string;
  techStack?: string[];
  visible?: boolean;
  featured?: boolean;
  sortOrder?: number;
  images?: string[];
  imageKeys?: string[];
  createdAt?: string;
};

export type SocialRecord = {
  _id: string;
  platformName: string;
  icon: string;
  url: string;
  visible?: boolean;
  createdAt?: string;
};

export type DeveloperExperience = {
  company: string;
  title: string;
  duration?: string;
  description?: string;
};

export type DeveloperRecord = {
  _id: string;
  name: string;
  role: string;
  bio?: string;
  skills?: string[];
  experience?: DeveloperExperience[];
  image?: string;
  imageKey?: string;
  visible?: boolean;
  sortOrder?: number;
  createdAt?: string;
};

export type DeveloperFormState = {
  name: string;
  role: string;
  bio: string;
  skills: string;
  experienceInput: string;
  visible: boolean;
  sortOrder: number;
  imageFile: File | null;
  existingImageKey: string;
};

export type ClientReviewRecord = {
  _id: string;
  clientName: string;
  clientRole?: string;
  company?: string;
  quote: string;
  rating?: number;
  projectName?: string;
  visible?: boolean;
  sortOrder?: number;
  createdAt?: string;
};

export type ClientReviewFormState = {
  clientName: string;
  clientRole: string;
  company: string;
  quote: string;
  rating: number;
  projectName: string;
  visible: boolean;
  sortOrder: number;
};

export type QueryRecord = {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: "seen" | "unseen";
  createdAt?: string;
};

export type ProjectFormState = {
  name: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  liveLink: string;
  techStack: string;
  visible: boolean;
  imageFiles: File[];
  existingImageKeys: string[];
};

export type SocialFormState = {
  platformName: string;
  icon: string;
  url: string;
  visible: boolean;
};

export type HeroFormState = {
  availabilityText: string;
  headlineLine1: string;
  headlineLine2: string;
  introText: string;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  statsInput: string;
  techMarqueeInput: string;
  skillsInput: string;
};
