import mongoose from "mongoose";

const heroStatSchema = new mongoose.Schema(
  {
    value: { type: String, required: true },
    label: { type: String, required: true }
  },
  { _id: false }
);

const heroSkillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    level: { type: Number, default: 80, min: 0, max: 100 },
    icon: { type: String, default: "code" },
    category: { type: String, enum: ["main", "side"], default: "main" }
  },
  { _id: false }
);

export const COMPANY_SERVICES = [
  {
    name: "Web Application Development",
    description: "Custom web platforms built with MERN & MEAN. Scalable, secure, and ready for real users.",
    icon: "globe",
    category: "main",
    level: 100
  },
  {
    name: "Mobile App Development",
    description: "Cross-platform iOS & Android apps with React Native and Flutter, shipped to the stores.",
    icon: "smartphone",
    category: "main",
    level: 100
  },
  {
    name: "Cloud & DevOps",
    description: "AWS infrastructure, Docker, CI/CD pipelines, and Cloudflare setups keep products fast and resilient.",
    icon: "cloud",
    category: "main",
    level: 100
  },
  {
    name: "API & Backend Engineering",
    description: "High-performance REST & GraphQL APIs, payments, auth, and microservices built for growth.",
    icon: "server",
    category: "main",
    level: 100
  },
  {
    name: "Product UI & Frontend",
    description: "Polished user interfaces in React, Next.js, and Angular that convert and delight.",
    icon: "palette",
    category: "side",
    level: 100
  },
  {
    name: "Support & Iteration",
    description: "Ongoing maintenance, monitoring, and feature delivery so your product keeps improving.",
    icon: "shield",
    category: "side",
    level: 100
  }
];

const heroSettingSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true },
    availabilityText: { type: String, default: "Available for new projects" },
    headlineLine1: { type: String, default: "Backend that scales." },
    headlineLine2: { type: String, default: "Frontend that delights." },
    introText: {
      type: String,
      default:
        "I'm a Full Stack Developer specialising in MERN, performance, and clean architecture. I build systems that handle real load without falling over."
    },
    primaryCtaLabel: { type: String, default: "View my work" },
    primaryCtaTarget: { type: String, default: "projects" },
    secondaryCtaLabel: { type: String, default: "Let's talk" },
    secondaryCtaTarget: { type: String, default: "contact" },
    resumeUrl: { type: String, default: "" },
    stats: {
      type: [heroStatSchema],
      default: [
        { value: "100k+", label: "Users served" },
        { value: "5+", label: "Years building" },
        { value: "20+", label: "Projects shipped" }
      ]
    },
    techMarquee: {
      type: [String],
      default: ["Node.js", "React", "React Native", "Flutter", "MongoDB", "Express", "TypeScript", "AWS", "Docker", "PostgreSQL", "Next.js", "GraphQL"]
    },
    skills: {
      type: [heroSkillSchema],
      default: COMPANY_SERVICES
    }
  },
  { timestamps: true }
);

export const HeroSetting = mongoose.model("HeroSetting", heroSettingSchema);
