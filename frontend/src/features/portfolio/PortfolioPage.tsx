"use client";

import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Database,
  Server,
  Zap,
  Award,
  ArrowRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  X,
  ChevronLeft,
  ChevronRight,
  Send,
  Twitter,
  Sparkles,
  Phone,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Cloud,
  Star,
  Quote,
  Monitor,
  RefreshCw,
  LayoutTemplate
} from "lucide-react";
import { useState, useEffect, useMemo, useRef, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { API_BASE } from "@/lib/api";
import { HeroVisual } from "./HeroVisual";
import { AboutVisual } from "./AboutVisual";

const themes = {
  purpleCyan: { name: "Purple Cyan", primary: "147, 51, 234", secondary: "6, 182, 212", accent: "168, 85, 247" },
  emeraldTeal: { name: "Emerald Teal", primary: "16, 185, 129", secondary: "20, 184, 166", accent: "52, 211, 153" },
  sunsetOrange: { name: "Sunset Orange", primary: "251, 146, 60", secondary: "239, 68, 68", accent: "253, 186, 116" },
  blueIndigo: { name: "Blue Indigo", primary: "59, 130, 246", secondary: "99, 102, 241", accent: "139, 92, 246" },
  rosePink: { name: "Rose Pink", primary: "236, 72, 153", secondary: "244, 63, 94", accent: "249, 168, 212" },
  amberGold: { name: "Amber Gold", primary: "217, 119, 6", secondary: "245, 158, 11", accent: "252, 211, 77" },
  oceanSky: { name: "Ocean Sky", primary: "2, 132, 199", secondary: "56, 189, 248", accent: "125, 211, 252" },
  limeMint: { name: "Lime Mint", primary: "101, 163, 13", secondary: "16, 185, 129", accent: "132, 204, 22" },
  violetMagenta: { name: "Violet Magenta", primary: "124, 58, 237", secondary: "217, 70, 239", accent: "232, 121, 249" },
  crimsonCoral: { name: "Crimson Coral", primary: "190, 24, 93", secondary: "251, 113, 133", accent: "253, 164, 175" },
  forestAqua: { name: "Forest Aqua", primary: "22, 101, 52", secondary: "6, 182, 212", accent: "45, 212, 191" },
  slateNeon: { name: "Slate Neon", primary: "30, 41, 59", secondary: "34, 211, 238", accent: "125, 211, 252" },
  royalGold: { name: "Royal Gold", primary: "67, 56, 202", secondary: "234, 179, 8", accent: "250, 204, 21" },
  midnightCyan: { name: "Midnight Cyan", primary: "15, 23, 42", secondary: "6, 182, 212", accent: "34, 211, 238" },
  lavaGlow: { name: "Lava Glow", primary: "185, 28, 28", secondary: "249, 115, 22", accent: "251, 146, 60" },
  mintBerry: { name: "Mint Berry", primary: "16, 185, 129", secondary: "236, 72, 153", accent: "244, 114, 182" },
  copperTeal: { name: "Copper Teal", primary: "180, 83, 9", secondary: "13, 148, 136", accent: "20, 184, 166" },
  neonLime: { name: "Neon Lime", primary: "132, 204, 22", secondary: "34, 197, 94", accent: "163, 230, 53" },
  arcticBlue: { name: "Arctic Blue", primary: "14, 165, 233", secondary: "103, 232, 249", accent: "56, 189, 248" },
  plumWine: { name: "Plum Wine", primary: "126, 34, 206", secondary: "190, 24, 93", accent: "217, 70, 239" },
  peachFuzz: { name: "Peach Fuzz", primary: "251, 113, 133", secondary: "251, 146, 60", accent: "253, 186, 116" },
  cyberPurple: { name: "Cyber Purple", primary: "109, 40, 217", secondary: "34, 211, 238", accent: "168, 85, 247" },
  obsidianAmber: { name: "Obsidian Amber", primary: "17, 24, 39", secondary: "245, 158, 11", accent: "251, 191, 36" },
  skyLavender: { name: "Sky Lavender", primary: "56, 189, 248", secondary: "192, 132, 252", accent: "216, 180, 254" },
  rubySun: { name: "Ruby Sun", primary: "225, 29, 72", secondary: "250, 204, 21", accent: "253, 224, 71" },
  pineGold: { name: "Pine Gold", primary: "22, 101, 52", secondary: "245, 158, 11", accent: "250, 204, 21" },
  indigoMint: { name: "Indigo Mint", primary: "67, 56, 202", secondary: "52, 211, 153", accent: "110, 231, 183" },
  aquaRose: { name: "Aqua Rose", primary: "6, 182, 212", secondary: "244, 63, 94", accent: "251, 113, 133" },
  steelBlue: { name: "Steel Blue", primary: "51, 65, 85", secondary: "59, 130, 246", accent: "96, 165, 250" },
  mangoFire: { name: "Mango Fire", primary: "245, 158, 11", secondary: "239, 68, 68", accent: "251, 146, 60" },
  glacierGreen: { name: "Glacier Green", primary: "20, 184, 166", secondary: "134, 239, 172", accent: "94, 234, 212" },
  cosmicOrange: { name: "Cosmic Orange", primary: "124, 45, 18", secondary: "251, 146, 60", accent: "253, 186, 116" },
  graphiteAqua: { name: "Graphite Aqua", primary: "31, 41, 55", secondary: "45, 212, 191", accent: "94, 234, 212" }
};

type HeroContent = {
  availabilityText: string;
  headlineLine1: string;
  headlineLine2: string;
  introText: string;
  primaryCtaLabel: string;
  primaryCtaTarget: string;
  secondaryCtaLabel: string;
  secondaryCtaTarget: string;
  stats: { value: string; label: string }[];
  techMarquee: string[];
};

type DeveloperProfile = {
  _id?: string;
  name: string;
  role: string;
  bio?: string;
  skills?: string[];
  experience?: { company: string; title: string; duration?: string; description?: string }[];
  image?: string;
};

type ThemeKey = keyof typeof themes;

type ServiceItem = { name: string; description: string; icon: string; category: string };

type ClientReview = {
  _id?: string;
  clientName: string;
  clientRole?: string;
  company?: string;
  quote: string;
  rating?: number;
  projectName?: string;
};

type AboutContent = {
  title: string;
  bio: string;
  profileDetails: string;
};

const defaultAboutContent: AboutContent = {
  title: "About Us",
  bio: "We are a technology-driven software development company specializing in scalable, secure, and high-performance web and mobile applications using MERN, MEAN, Flutter, and React Native.",
  profileDetails:
    "Our engineering team delivers end-to-end solutions from robust backend architectures to delightful user interfaces."
};

const ABOUT_STATS = [
  { value: "20+", label: "Delivered Projects" },
  { value: "99.9%", label: "Uptime & Reliability" },
  { value: "4+ Years", label: "Average Team Experience" }
];

const SERVICE_META: Record<string, { glow: string; tags: string[] }> = {
  globe: { glow: "250, 204, 21", tags: ["MERN", "MEAN", "Next.js"] },
  smartphone: { glow: "248, 113, 113", tags: ["Flutter", "React Native"] },
  cloud: { glow: "56, 189, 248", tags: ["AWS", "Docker", "CI/CD"] },
  server: { glow: "251, 146, 60", tags: ["Node.js", "Express", "RESTful"] },
  palette: { glow: "167, 139, 250", tags: ["UI/UX", "React", "Tailwind"] },
  shield: { glow: "45, 212, 191", tags: ["24/7 Monitoring", "SLA"] }
};

const defaultHeroContent: HeroContent = {
  availabilityText: "Available for new projects",
  headlineLine1: "Backend that scales.",
  headlineLine2: "Frontend that delights.",
  introText:
    "I'm a Full Stack Developer specialising in MERN, performance, and clean architecture. I build systems that handle real load without falling over.",
  primaryCtaLabel: "View my work",
  primaryCtaTarget: "projects",
  secondaryCtaLabel: "Let's talk",
  secondaryCtaTarget: "contact",
  stats: [
    { value: "100k+", label: "Users served" },
    { value: "5+", label: "Years building" },
    { value: "20+", label: "Projects shipped" }
  ],
  techMarquee: ["Node.js", "React", "React Native", "Flutter", "MongoDB", "Express", "TypeScript", "AWS", "Docker", "PostgreSQL", "Next.js", "GraphQL"]
};

export function PortfolioPage({ initialThemeKey = "purpleCyan" }: { initialThemeKey?: string }) {
  const resolvedInitialTheme: ThemeKey =
    initialThemeKey && initialThemeKey in themes ? (initialThemeKey as ThemeKey) : "purpleCyan";
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeKey>(resolvedInitialTheme);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmittingQuery, setIsSubmittingQuery] = useState(false);
  const [submitToast, setSubmitToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [socialLinks, setSocialLinks] = useState<{ platformName: string; icon: string; url: string }[]>([]);
  const [developers, setDevelopers] = useState<DeveloperProfile[]>([]);
  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(true);
  const [isLoadingDevelopers, setIsLoadingDevelopers] = useState(true);
  const [services, setServices] = useState<ServiceItem[]>([
    {
      name: "Web Application Development",
      description: "Custom web platforms built with MERN & MEAN. Scalable, secure, and ready for real users.",
      icon: "globe",
      category: "main"
    },
    {
      name: "Mobile App Development",
      description: "Cross-platform iOS & Android apps with React Native and Flutter, shipped to the stores.",
      icon: "smartphone",
      category: "main"
    },
    {
      name: "Cloud & DevOps",
      description: "AWS infrastructure, Docker, CI/CD pipelines, and Cloudflare setups keep products fast and resilient.",
      icon: "cloud",
      category: "main"
    },
    {
      name: "API & Backend Engineering",
      description: "High-performance REST & GraphQL APIs, payments, auth, and microservices built for growth.",
      icon: "server",
      category: "main"
    },
    {
      name: "Product UI & Frontend",
      description: "Polished user interfaces in React, Next.js, and Angular that convert and delight.",
      icon: "palette",
      category: "side"
    },
    {
      name: "Support & Iteration",
      description: "Ongoing maintenance, monitoring, and feature delivery so your product keeps improving.",
      icon: "shield",
      category: "side"
    }
  ]);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [reviewDragX, setReviewDragX] = useState(0);
  const [isReviewDragging, setIsReviewDragging] = useState(false);
  const reviewDragStartX = useRef(0);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const navItems = ["About", "Services", "Projects", "Developers", "Reviews", "Contact"] as const;
  const theme = themes[currentTheme];
  const highlightedNav = hoveredNav || activeSection;

  useEffect(() => {
    window.localStorage.setItem("lp_theme_key", currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.toLowerCase());
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    const isModalOpen = selectedProject !== null;
    const { body } = document;
    if (isModalOpen) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      body.style.overflow = "hidden";
      if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      body.style.overflow = "";
      body.style.paddingRight = "";
    }
    return () => {
      body.style.overflow = "";
      body.style.paddingRight = "";
    };
  }, [selectedProject]);

  useEffect(() => {
    let frame = 0;
    const handleMouseMove = (e: MouseEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setCursorPosition({ x: e.clientX, y: e.clientY });
        frame = 0;
      });
    };
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
      setIsScrolled(currentScroll > 24);
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sessionId =
      sessionStorage.getItem("lp_session_id") ||
      `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem("lp_session_id", sessionId);
    fetch(`${API_BASE}/analytics/public/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, event: "start" })
    }).catch(() => null);

    const interval = setInterval(() => {
      fetch(`${API_BASE}/analytics/public/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, event: "heartbeat" })
      }).catch(() => null);
    }, 30000);

    const onUnload = () => {
      navigator.sendBeacon(
        `${API_BASE}/analytics/public/track`,
        new Blob([JSON.stringify({ sessionId, event: "end" })], { type: "application/json" })
      );
    };
    window.addEventListener("beforeunload", onUnload);

    const resolveProjectImage = (img: string) => {
      if (!img) return "";
      if (img.startsWith("http")) return img;
      if (img.startsWith("/")) return img;
      return img;
    };

    const normalizeApiProject = (project: any) => ({
      slug: project.slug || "",
      title: project.name || project.title || "Untitled Project",
      description: project.detailedDescription || project.description || "",
      briefDescription: project.shortDescription || project.briefDescription || "",
      tech: Array.isArray(project.techStack) ? project.techStack : Array.isArray(project.tech) ? project.tech : [],
      images:
        Array.isArray(project.images) && project.images.length
          ? project.images.map(resolveProjectImage)
          : ["https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop"]
    });

    const publicFetch = (path: string) =>
      fetch(`${API_BASE}${path}`, { cache: "no-store" }).then((r) => {
        if (!r.ok) throw new Error(`Failed ${path}`);
        return r.json();
      });

    publicFetch("/projects/public")
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data.map(normalizeApiProject));
        }
      })
      .catch(() => null)
      .finally(() => setIsLoadingProjects(false));

    publicFetch("/developers/public")
      .then((data) => {
        if (Array.isArray(data)) setDevelopers(data);
      })
      .catch(() => null)
      .finally(() => setIsLoadingDevelopers(false));

    publicFetch("/reviews/public")
      .then((data) => {
        if (Array.isArray(data) && data.length) {
          setReviews(data);
          setReviewIndex(0);
        }
      })
      .catch(() => null);

    publicFetch("/hero/public")
      .then((data) => {
        if (!data) return;
        setHeroContent({
          availabilityText: data.availabilityText || defaultHeroContent.availabilityText,
          headlineLine1: data.headlineLine1 || defaultHeroContent.headlineLine1,
          headlineLine2: data.headlineLine2 || defaultHeroContent.headlineLine2,
          introText: data.introText || defaultHeroContent.introText,
          primaryCtaLabel: data.primaryCtaLabel || defaultHeroContent.primaryCtaLabel,
          primaryCtaTarget: data.primaryCtaTarget || defaultHeroContent.primaryCtaTarget,
          secondaryCtaLabel: data.secondaryCtaLabel || defaultHeroContent.secondaryCtaLabel,
          secondaryCtaTarget: data.secondaryCtaTarget || defaultHeroContent.secondaryCtaTarget,
          stats: Array.isArray(data.stats) && data.stats.length ? data.stats : defaultHeroContent.stats,
          techMarquee: Array.isArray(data.techMarquee) && data.techMarquee.length ? data.techMarquee : defaultHeroContent.techMarquee
        });
        if (Array.isArray(data.skills) && data.skills.length) {
          setServices(
            data.skills.map((s: Partial<ServiceItem> & { level?: number }) => ({
              name: s.name || "",
              description: s.description || "",
              icon: s.icon || "code",
              category: s.category === "side" ? "side" : "main"
            }))
          );
        }
      })
      .catch(() => null);

    publicFetch("/about/public")
      .then((data) => {
        if (!data) return;
        setAboutContent({
          title: data.title?.trim() || defaultAboutContent.title,
          bio: data.bio?.trim() || defaultAboutContent.bio,
          profileDetails: data.profileDetails?.trim() || ""
        });
      })
      .catch(() => null);

    publicFetch("/social-links/public")
      .then((data) => {
        if (Array.isArray(data)) {
          setSocialLinks(
            data.filter((s: { icon?: string; platformName?: string }) => {
              const key = (s.icon || s.platformName || "").toLowerCase();
              return key !== "github";
            })
          );
        }
      })
      .catch(() => null);

    publicFetch("/theme/public")
      .then((data) => {
        const themeKey = data?.themeKey;
        if (typeof themeKey === "string" && themeKey in themes) {
          setCurrentTheme(themeKey as ThemeKey);
        }
      })
      .catch(() => null);

    return () => {
      clearInterval(interval);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, []);

  const smoothScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmittingQuery) return;
    setIsSubmittingQuery(true);
    const sessionId = sessionStorage.getItem("lp_session_id") || "";
    try {
      const res = await fetch(`${API_BASE}/queries/public`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, sessionId })
      });
      if (!res.ok) {
        throw new Error("Failed to submit message");
      }
      setFormData({ name: "", email: "", message: "" });
      setSubmitToast({ type: "success", text: "Message sent! I'll get back to you soon." });
    } catch {
      setSubmitToast({ type: "error", text: "Couldn't send your message. Please try again." });
    } finally {
      setIsSubmittingQuery(false);
    }
  };

  useEffect(() => {
    if (!submitToast) return;
    const timer = setTimeout(() => setSubmitToast(null), 4000);
    return () => clearTimeout(timer);
  }, [submitToast]);

  const socialIconByName: Record<string, typeof Github> = {
    github: Github,
    linkedin: Linkedin,
    mail: Mail,
    twitter: Twitter,
    phone: Phone
  };

  const goToReview = (next: number) => {
    if (!reviews.length) return;
    const len = reviews.length;
    setReviewIndex(((next % len) + len) % len);
  };

  const onReviewPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reviews.length < 2) return;
    if ((event.target as HTMLElement | null)?.closest?.("button, a")) return;
    setIsReviewDragging(true);
    reviewDragStartX.current = event.clientX;
    setReviewDragX(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onReviewPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isReviewDragging) return;
    setReviewDragX(event.clientX - reviewDragStartX.current);
  };

  const onReviewPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isReviewDragging) return;
    const delta = event.clientX - reviewDragStartX.current;
    setIsReviewDragging(false);
    setReviewDragX(0);
    if (Math.abs(delta) > 56) {
      goToReview(reviewIndex + (delta < 0 ? 1 : -1));
    }
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* already released */
    }
  };

  const skillIconByName: Record<string, typeof Server> = {
    server: Server,
    code: Code2,
    database: Database,
    zap: Zap,
    globe: Monitor,
    smartphone: Smartphone,
    cloud: Cloud,
    palette: LayoutTemplate,
    shield: RefreshCw
  };

  const [projects, setProjects] = useState<
    {
      slug: string;
      title: string;
      description: string;
      briefDescription: string;
      tech: string[];
      images: string[];
    }[]
  >([]);

  const trustedPartnerNames = useMemo(() => {
    const fromReviews = reviews.map((r) => r.projectName || r.company || "").filter(Boolean);
    const fromProjects = projects.map((p) => p.title).filter(Boolean);
    const merged = Array.from(new Set([...fromReviews, ...fromProjects]));
    return (merged.length ? merged : ["Speakesy", "Influbee", "Tripplanner", "Gymweek", "EduLearn"]).slice(0, 5);
  }, [reviews, projects]);

  const contactSocials = useMemo(() => {
    const fallback = [
      { platformName: "Email", icon: "mail", url: "mailto:mohitswami244@gmail.com" },
      { platformName: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/mohitswami17" },
      { platformName: "Phone", icon: "phone", url: "tel:+919910357662" }
    ];
    const source = socialLinks.length ? socialLinks : fallback;
    return source.filter((s) => {
      const key = (s.icon || s.platformName || "").toLowerCase();
      return key !== "github";
    });
  }, [socialLinks]);

  const footerSocials = useMemo(() => {
    const fallback = [
      { platformName: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/mohitswami17" },
      { platformName: "Email", icon: "mail", url: "mailto:mohitswami244@gmail.com" }
    ];
    const source = socialLinks.length
      ? socialLinks.filter((s) => ["linkedin", "mail"].includes((s.icon || s.platformName || "").toLowerCase()))
      : fallback;
    return source.filter((s) => {
      const key = (s.icon || s.platformName || "").toLowerCase();
      return key !== "github";
    });
  }, [socialLinks]);

  const achievements = [
    { icon: Award, text: "Published reusable error monitoring package on NPM" },
    { icon: Zap, text: "Optimized backend performance for 100k+ users" },
    { icon: Code2, text: "Built subscription systems with Stripe, Paytm & Klarna" }
  ];

  return (
    <>
      {/* Header outside overflow/filter ancestors so backdrop-filter can sample page content */}
      <header
        className="fixed inset-x-0 top-0 z-50 transition-[padding] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ padding: isScrolled ? "0.75rem 0.75rem 0" : "0" }}
      >
        {/* Full-bleed frost veil — blurs content that scrolls under the header */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 transition-[height,opacity] duration-500"
          style={{
            height: isScrolled ? "5.75rem" : "5rem",
            opacity: isScrolled ? 1 : 0.9,
            background: "linear-gradient(to bottom, rgba(2,6,23,0.5) 0%, rgba(2,6,23,0.28) 65%, rgba(2,6,23,0) 100%)",
            backdropFilter: "blur(30px) saturate(1.5)",
            WebkitBackdropFilter: "blur(30px) saturate(1.5)"
          }}
        />
        <nav
          className={`header-glass relative z-[1] mx-auto transition-[max-width,border-radius,padding,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]${isScrolled ? " is-scrolled" : ""}`}
          style={
            isScrolled
              ? {
                  maxWidth: "64rem",
                  borderRadius: "1.75rem",
                  padding: "0.75rem 1.1rem",
                  border: `1px solid rgba(${theme.secondary}, 0.32)`,
                  boxShadow: `0 18px 50px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.08)`
                }
              : {
                  maxWidth: "80rem",
                  borderRadius: "0px",
                  padding: "1.25rem 1.75rem",
                  borderBottom: `1px solid rgba(${theme.secondary}, 0.2)`,
                  boxShadow: "none"
                }
          }
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 z-[1] h-px"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(${theme.secondary},0.7), rgba(${theme.accent},0.55), transparent)`
            }}
            animate={{ opacity: isScrolled ? 1 : 0.35, scaleX: [0.85, 1, 0.85] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-[1] flex items-center justify-between gap-3">
            <motion.button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex min-w-0 items-center gap-3"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative grid h-11 w-11 shrink-0 place-items-center">
                <motion.span
                  aria-hidden
                  className="absolute inset-0 rounded-[0.9rem]"
                  style={{
                    background: `conic-gradient(from 120deg, rgb(${theme.primary}), rgb(${theme.secondary}), rgb(${theme.accent}), rgb(${theme.primary}))`
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                <span className="absolute inset-[2px] rounded-[0.8rem] bg-slate-950" />
                <span
                  className="relative z-[1] text-[11px] font-black tracking-[0.18em] text-white"
                  style={{ textShadow: `0 0 18px rgba(${theme.secondary}, 0.55)` }}
                >
                  MS
                </span>
                <motion.span
                  aria-hidden
                  className="absolute -right-1 -top-1 h-2 w-2 rounded-full"
                  style={{ background: `rgb(${theme.secondary})` }}
                  animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
              </span>
              <span className="min-w-0 text-left leading-tight">
                <span className="block truncate text-sm font-semibold tracking-wide text-slate-50 sm:text-base">MS Tech</span>
                <span className="hidden text-[10px] uppercase tracking-[0.28em] text-slate-500 sm:block">
                  Build · Ship · Scale
                </span>
              </span>
            </motion.button>

            <div
              className="relative hidden items-center gap-1 rounded-full border px-1.5 py-1 md:flex"
              style={{
                borderColor: `rgba(${theme.primary}, 0.22)`,
                background: "rgba(15, 23, 42, 0.45)"
              }}
              onMouseLeave={() => setHoveredNav(null)}
            >
              {navItems.map((item) => {
                const id = item.toLowerCase();
                const isActive = highlightedNav === id;
                return (
                  <button
                    key={item}
                    type="button"
                    onMouseEnter={() => setHoveredNav(id)}
                    onClick={() => smoothScrollTo(id)}
                    className="relative z-[1] px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm"
                    style={{ color: isActive ? "#f8fafc" : "#94a3b8" }}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-full"
                        style={{
                          background: `linear-gradient(120deg, rgba(${theme.primary},0.35), rgba(${theme.secondary},0.28))`,
                          boxShadow: `inset 0 0 0 1px rgba(${theme.secondary},0.35)`
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      />
                    ) : null}
                    <span className="relative">{item}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="relative grid h-10 w-10 place-items-center md:hidden"
                aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileNavOpen}
                onClick={() => setIsMobileNavOpen((open) => !open)}
              >
                <span
                  className="absolute inset-0 rounded-xl border"
                  style={{ borderColor: `rgba(${theme.secondary}, 0.35)`, background: "rgba(15,23,42,0.65)" }}
                />
                <span className="relative flex h-3.5 w-5 flex-col justify-between">
                  <motion.span
                    className="block h-0.5 origin-center rounded-full bg-slate-100"
                    animate={isMobileNavOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  />
                  <motion.span
                    className="block h-0.5 rounded-full bg-slate-100"
                    animate={isMobileNavOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  />
                  <motion.span
                    className="block h-0.5 origin-center rounded-full bg-slate-100"
                    animate={isMobileNavOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  />
                </span>
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[2px] overflow-hidden rounded-b-[inherit]">
            <div
              className="h-full transition-[width] duration-300 ease-out"
              style={{
                width: `${Math.max(scrollProgress, 2)}%`,
                background: `linear-gradient(90deg, rgb(${theme.primary}), rgb(${theme.secondary}), rgb(${theme.accent}))`
              }}
            />
          </div>
        </nav>

        <AnimatePresence>
          {isMobileNavOpen ? (
            <div className="relative md:hidden mx-3 mt-2 sm:mx-5">
              <motion.div
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[1.5rem] border"
                style={{
                  borderColor: `rgba(${theme.secondary}, 0.28)`,
                  boxShadow: "0 24px 60px rgba(0,0,0,0.45)"
                }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    background: "rgba(8, 15, 28, 0.62)",
                    backdropFilter: "blur(36px) saturate(1.5)",
                    WebkitBackdropFilter: "blur(36px) saturate(1.5)"
                  }}
                />
                <div className="relative z-[1] space-y-1 p-3">
                  {navItems.map((item, index) => {
                    const id = item.toLowerCase();
                    const isActive = activeSection === id;
                    return (
                      <motion.button
                        key={item}
                        type="button"
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * index, type: "spring", stiffness: 280, damping: 22 }}
                        className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-sm font-medium"
                        style={{
                          color: isActive ? "#f8fafc" : "#cbd5e1",
                          background: isActive
                            ? `linear-gradient(110deg, rgba(${theme.primary},0.28), rgba(${theme.secondary},0.18))`
                            : "transparent"
                        }}
                        onClick={() => {
                          setIsMobileNavOpen(false);
                          smoothScrollTo(id);
                        }}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ background: isActive ? `rgb(${theme.secondary})` : "rgba(148,163,184,0.5)" }}
                          />
                          {item}
                        </span>
                        <ArrowRight size={14} className={isActive ? "opacity-90" : "opacity-30"} />
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>
      </header>

      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-x-hidden">
      {/* Soft glow without CSS filter — filter on any fixed layer breaks backdrop-filter on the header */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{
          width: "900px",
          height: "900px",
          background: `radial-gradient(circle, rgba(${theme.primary}, 0.18) 0%, rgba(${theme.secondary}, 0.1) 28%, transparent 62%)`,
          left: cursorPosition.x - 450,
          top: cursorPosition.y - 450
        }}
        transition={{ type: "spring", damping: 40, stiffness: 150, mass: 0.5 }}
      />

      <section className="relative z-10 min-h-[100svh] w-full overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 75% 45%, rgba(6,182,212,0.12), transparent 55%), radial-gradient(ellipse 50% 40% at 20% 30%, rgba(250,204,21,0.08), transparent 60%)"
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-28 pb-16 lg:grid-cols-12 lg:gap-6 lg:pt-32 lg:pb-20">
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {heroContent.availabilityText}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 text-[2.35rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem] xl:text-6xl"
            >
              {heroContent.headlineLine1}
              <br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg, #fbbf24, #f59e0b 55%, #fcd34d)" }}>
                {heroContent.headlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-400 sm:text-base"
            >
              {heroContent.introText}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => smoothScrollTo(heroContent.primaryCtaTarget)}
                className="group flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:opacity-95"
                style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}
              >
                {heroContent.primaryCtaLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => smoothScrollTo(heroContent.secondaryCtaTarget)}
                className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 text-sm text-slate-200 backdrop-blur transition hover:bg-slate-800/70"
              >
                <Sparkles className="h-4 w-4" /> {heroContent.secondaryCtaLabel}
              </button>
              <div className="ml-1 flex items-center gap-2">
                {contactSocials.slice(0, 3).map((social, i) => {
                  const key = (social.icon || social.platformName || "").toLowerCase();
                  const Icon = socialIconByName[key] || socialIconByName[(social.platformName || "").toLowerCase()] || ExternalLink;
                  return (
                    <a
                      key={i}
                      href={social.url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platformName || "social link"}
                      className="grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-900/60 transition-colors hover:border-slate-500"
                      style={{ color: `rgb(${theme.secondary})` }}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
            className="relative lg:col-span-7 xl:col-span-7"
          >
            <HeroVisual primary={theme.primary} secondary={theme.secondary} accent={theme.accent} />
          </motion.div>
        </div>

        <div className="relative z-10 border-t border-slate-800/80 bg-slate-950/40 py-5 backdrop-blur">
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div
              className="flex shrink-0 gap-12 pr-12 text-xs uppercase tracking-[0.2em] text-slate-400 sm:text-sm"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              {[...heroContent.techMarquee, ...heroContent.techMarquee].map((t, i) => (
                <span key={`${t}-${i}`} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1 w-1 rounded-full" style={{ backgroundColor: `rgb(${theme.secondary})` }} />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 relative z-10 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-50 blur-3xl"
          style={{ background: "rgba(245,158,11,0.18)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ background: "rgba(56,189,248,0.16)" }}
        />
        <div className="max-w-6xl mx-auto relative">
          <div className="mb-10 text-center sm:mb-12">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              About Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              We engineer{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#fbbf24,#f59e0b)" }}>
                scalable digital products
              </span>{" "}
              from concept to cloud.
            </motion.h2>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="min-w-0"
            >
              <h3 className="mb-4 text-xl font-semibold text-white sm:text-2xl">
                Building scalable, secure, and high-performance digital solutions.
              </h3>
              {aboutContent.bio ? (
                <p className="mb-4 text-slate-400 leading-relaxed whitespace-pre-line">{aboutContent.bio}</p>
              ) : null}
              {aboutContent.profileDetails ? (
                <p className="mb-8 text-slate-400 leading-relaxed whitespace-pre-line">{aboutContent.profileDetails}</p>
              ) : null}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ABOUT_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-700/70 bg-slate-900/60 px-4 py-4 text-center backdrop-blur-sm"
                  >
                    <div className="text-2xl font-bold text-amber-400 sm:text-[1.65rem]">{stat.value}</div>
                    <div className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <AboutVisual />
          </div>
        </div>
      </section>

      <section id="services" className="py-20 px-6 relative z-10 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(245,158,11,0.12), transparent 60%)"
          }}
        />
        <div className="max-w-6xl mx-auto relative">
          <div className="mb-12 text-center">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 inline-flex items-center rounded-full border border-amber-400/45 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.15)]"
            >
              Services
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-white sm:text-4xl lg:text-[2.5rem]"
            >
              Our Specialized{" "}
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#fbbf24,#f59e0b)" }}>
                Engineering Services
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-4 max-w-2xl text-slate-400"
            >
              End-to-end product engineering for companies that need reliable software, shipped with care.
            </motion.p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const meta = SERVICE_META[service.icon] || { glow: theme.secondary, tags: ["Engineering"] };
              const accent = meta.glow;
              const ServiceIcon = skillIconByName[service.icon] || Code2;
              return (
                <motion.div
                  key={`${service.name}-${index}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07, type: "spring", stiffness: 240, damping: 20 }}
                  whileHover={{ y: -8 }}
                  className="group relative flex min-h-[250px] min-w-0 flex-col overflow-hidden rounded-2xl border bg-slate-950/70 p-5 backdrop-blur-md sm:p-6"
                  style={{
                    borderColor: `rgba(${accent}, 0.45)`,
                    boxShadow: `0 0 0 1px rgba(${accent}, 0.08), 0 18px 40px rgba(${accent}, 0.12)`
                  }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: `radial-gradient(circle at 20% 15%, rgba(${accent}, 0.18), transparent 55%)` }}
                  />
                  <div
                    className="relative mb-4 inline-grid h-12 w-12 place-items-center rounded-xl"
                    style={{
                      background: `rgba(${accent}, 0.12)`,
                      border: `1px solid rgba(${accent}, 0.4)`,
                      boxShadow: `0 0 22px rgba(${accent}, 0.25)`
                    }}
                  >
                    <ServiceIcon style={{ color: `rgb(${accent})` }} size={24} />
                  </div>
                  <h3 className="relative mb-2 text-lg font-semibold text-white">{service.name}</h3>
                  <p className="relative mb-5 flex-1 text-sm leading-relaxed text-slate-400">
                    {service.description || "Production-ready engineering tailored to your product goals."}
                  </p>
                  <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {meta.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border px-2.5 py-1 text-[10px] font-medium"
                          style={{
                            borderColor: `rgba(${accent}, 0.35)`,
                            color: `rgb(${accent})`,
                            background: `rgba(${accent}, 0.1)`
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => smoothScrollTo("contact")}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 transition hover:text-amber-200"
                    >
                      Learn More <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}>
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingProjects
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={`project-skeleton-${index}`}
                    className="relative bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, rgba(${theme.primary}, 0.1) 0%, rgba(${theme.secondary}, 0.1) 50%, rgba(${theme.primary}, 0.1) 100%)`,
                      borderColor: `rgba(${theme.primary}, 0.2)`,
                      boxShadow: `0 10px 40px rgba(${theme.primary}, 0.12)`
                    }}
                  >
                    <div className="relative z-10 animate-pulse">
                      <div className="h-48 bg-slate-700/40 relative overflow-hidden">
                        <div
                          className="absolute inset-0"
                          style={{ background: `linear-gradient(135deg, rgba(${theme.primary}, 0.12), rgba(${theme.secondary}, 0.12))` }}
                        />
                      </div>
                      <div className="p-6">
                        <div className="h-6 w-2/3 rounded-md bg-slate-700/50 mb-4" />
                        <div className="space-y-2 mb-5">
                          <div className="h-3 w-full rounded bg-slate-700/40" />
                          <div className="h-3 w-11/12 rounded bg-slate-700/40" />
                          <div className="h-3 w-3/4 rounded bg-slate-700/40" />
                        </div>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {Array.from({ length: 4 }).map((__, badgeIndex) => (
                            <div
                              key={`skeleton-badge-${index}-${badgeIndex}`}
                              className="h-6 rounded-full"
                              style={{ width: `${48 + badgeIndex * 14}px`, background: `rgba(${theme.primary}, 0.18)` }}
                            />
                          ))}
                        </div>
                        <div className="h-4 w-28 rounded bg-slate-700/50" />
                      </div>
                    </div>
                  </div>
                ))
              : projects.map((project, index) => (
              <motion.div onClick={() => { setSelectedProject(index); setCurrentImageIndex(0); }} key={project.slug || project.title} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: Math.min(index, 5) * 0.12, type: "spring", stiffness: 200, damping: 20 }} whileHover={{ y: -10 }} className="relative flex h-full flex-col bg-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border shadow-xl transition-all duration-500 group" style={{ background: `linear-gradient(135deg, rgba(${theme.primary}, 0.1) 0%, rgba(${theme.secondary}, 0.1) 50%, rgba(${theme.primary}, 0.1) 100%)`, borderColor: `rgba(${theme.primary}, 0.2)`, boxShadow: `0 10px 40px rgba(${theme.primary}, 0.2)` }}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 animate-[spin_8s_linear_infinite]" style={{ background: `linear-gradient(135deg, rgba(${theme.primary}, 0.2), rgba(${theme.secondary}, 0.2), rgba(${theme.accent}, 0.2))`, cursor: 'pointer' }} />
                </div>
                <div style={{ cursor: 'pointer' }} className="relative z-10 flex flex-1 flex-col">
                  <div className="h-48 overflow-hidden flex gap-0.5 bg-slate-700/30">
                    {project.images && project.images.length > 0 ? (
                      <div className="flex-1 h-full overflow-hidden relative">
                        <img src={project.images[0]} alt={`${project.title}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    ) : (
                      <div className="flex-1 h-full overflow-hidden relative">
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop" alt={`${project.title}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-1 flex-col">
                    <h3 className="text-xl font-bold text-slate-200 mb-2 line-clamp-1">{project.title}</h3>
                    <p className="text-slate-400 mb-4 text-sm line-clamp-3">{project.briefDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.slice(0, 6).map((tech) => (
                        <span key={tech} className="px-3 py-1 rounded-full text-xs border" style={{ background: `rgba(${theme.primary}, 0.2)`, color: `rgb(${theme.primary})`, borderColor: `rgba(${theme.primary}, 0.3)` }}>
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 6 ? (
                        <span className="px-3 py-1 rounded-full text-xs text-slate-400">+{project.tech.length - 6}</span>
                      ) : null}
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 400, damping: 17 }} onClick={() => { setSelectedProject(index); setCurrentImageIndex(0); }} className="mt-auto flex items-center gap-2 transition-colors" style={{ color: `rgb(${theme.secondary})` }}>
                      <span style={{ cursor: 'pointer' }}>View Project</span>
                      <ExternalLink size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="developers" className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-center bg-clip-text text-transparent"
            style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}
          >
            Developers
          </motion.h2>
          <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
            The people behind the work — skills, experience, and the craft they bring.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {isLoadingDevelopers
              ? Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-72 animate-pulse rounded-2xl border border-slate-700/50 bg-slate-900/40"
                  />
                ))
              : developers.length === 0
                ? (
                  <p className="md:col-span-2 text-center text-slate-500 py-10">
                    Developers will appear here once added in the admin panel.
                  </p>
                )
                : developers.map((dev, index) => (
                    <motion.article
                      key={dev._id || `${dev.name}-${index}`}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: Math.min(index, 4) * 0.1, type: "spring", stiffness: 220, damping: 22 }}
                      className="group overflow-hidden rounded-2xl border backdrop-blur-sm"
                      style={{
                        background: `linear-gradient(135deg, rgba(${theme.primary}, 0.1), rgba(${theme.secondary}, 0.08))`,
                        borderColor: `rgba(${theme.primary}, 0.25)`
                      }}
                    >
                      <div className="grid sm:grid-cols-[11rem_1fr]">
                        <div className="relative aspect-[3/4] sm:aspect-auto sm:min-h-[18rem] overflow-hidden bg-slate-900">
                          {dev.image ? (
                            <img
                              src={dev.image}
                              alt={dev.name}
                              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="absolute inset-0 grid place-items-center text-slate-600 text-sm">No photo</div>
                          )}
                          <div
                            className="pointer-events-none absolute inset-0 opacity-40"
                            style={{
                              background: `linear-gradient(to top, rgba(15,23,42,0.85), transparent 45%)`
                            }}
                          />
                        </div>
                        <div className="flex flex-col gap-4 p-6">
                          <div>
                            <h3 className="text-xl font-bold text-slate-100">{dev.name}</h3>
                            <p className="text-sm mt-1" style={{ color: `rgb(${theme.secondary})` }}>
                              {dev.role}
                            </p>
                          </div>
                          {dev.bio ? <p className="text-sm text-slate-400 leading-relaxed line-clamp-3">{dev.bio}</p> : null}
                          {Array.isArray(dev.skills) && dev.skills.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                              {dev.skills.slice(0, 8).map((skill) => (
                                <span
                                  key={skill}
                                  className="px-2.5 py-1 rounded-full text-xs border"
                                  style={{
                                    background: `rgba(${theme.primary}, 0.15)`,
                                    color: `rgb(${theme.primary})`,
                                    borderColor: `rgba(${theme.primary}, 0.3)`
                                  }}
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          ) : null}
                          {Array.isArray(dev.experience) && dev.experience.length > 0 ? (
                            <div className="space-y-3 mt-auto border-t border-slate-700/50 pt-4">
                              <p className="text-[11px] uppercase tracking-wider text-slate-500">Experience</p>
                              {dev.experience.slice(0, 3).map((exp, expIndex) => (
                                <div key={`${exp.company}-${expIndex}`} className="text-sm">
                                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                                    <p className="font-medium text-slate-200">{exp.title}</p>
                                    {exp.duration ? <span className="text-xs text-slate-500">{exp.duration}</span> : null}
                                  </div>
                                  <p className="text-slate-400 text-xs mt-0.5">{exp.company}</p>
                                  {exp.description ? (
                                    <p className="text-slate-500 text-xs mt-1 line-clamp-2">{exp.description}</p>
                                  ) : null}
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </motion.article>
                  ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-900/30 relative z-10 overflow-hidden">
        <div
          className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full opacity-40"
          style={{ background: `radial-gradient(circle, rgba(${theme.secondary},0.45), transparent 70%)` }}
          aria-hidden
        />
        <div className="max-w-4xl mx-auto relative">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-12 text-center bg-clip-text text-transparent"
            style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}
          >
            Key Achievements
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index, 6) * 0.12, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ y: -8 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 backdrop-blur-sm shadow-lg"
                style={{
                  background: `linear-gradient(135deg, rgba(${theme.primary}, 0.15), rgba(${theme.secondary}, 0.12))`,
                  borderColor: `rgba(${theme.primary}, 0.3)`
                }}
              >
                <span
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.accent}))` }}
                  aria-hidden
                />
                <span
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ boxShadow: `0 0 34px rgba(${theme.secondary}, 0.3)` }}
                  aria-hidden
                />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative mb-4 inline-grid h-14 w-14 place-items-center rounded-2xl"
                  style={{
                    background: `rgba(${theme.secondary}, 0.15)`,
                    border: `1px solid rgba(${theme.secondary}, 0.4)`,
                    boxShadow: `0 0 20px rgba(${theme.secondary}, 0.25)`
                  }}
                >
                  <achievement.icon style={{ color: `rgb(${theme.secondary})` }} size={28} />
                </motion.div>
                <p className="relative text-slate-200 text-sm leading-relaxed">{achievement.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {reviews.length > 0 ? (
        <section id="reviews" className="py-20 px-6 relative z-10 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full opacity-50 blur-3xl"
            style={{ background: "rgba(245,158,11,0.16)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 bottom-8 h-72 w-72 rounded-full opacity-40 blur-3xl"
            style={{ background: "rgba(245,158,11,0.12)" }}
          />

          <div className="mx-auto max-w-6xl relative min-w-0">
            <div className="mb-10 text-center sm:mb-12">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-4 inline-flex items-center rounded-full border border-amber-400/45 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300"
              >
                Client Reviews
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-white sm:text-4xl lg:text-[2.5rem]"
              >
                What Our{" "}
                <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#fbbf24,#f59e0b)" }}>
                  Partners Say
                </span>{" "}
                About Us
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mx-auto mt-4 max-w-2xl text-slate-400"
              >
                Real feedback from founders and engineering leaders we&apos;ve built products for.
              </motion.p>
            </div>

            <div
              className="relative select-none touch-pan-y"
              onPointerDown={onReviewPointerDown}
              onPointerMove={onReviewPointerMove}
              onPointerUp={onReviewPointerUp}
              onPointerCancel={onReviewPointerUp}
            >
              <div className="flex items-stretch justify-center gap-4 overflow-hidden px-1 py-2 sm:gap-5">
                {([-1, 0, 1] as const).map((offset) => {
                  const idx = ((reviewIndex + offset) % reviews.length + reviews.length) % reviews.length;
                  const review = reviews[idx];
                  const active = offset === 0;
                  const initials = (review.clientName || "?")
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase();
                  const roleLine = [review.clientRole, review.company || review.projectName].filter(Boolean).join(", ");

                  return (
                    <motion.article
                      key={`${review._id || idx}-${offset}`}
                      animate={{
                        opacity: active ? 1 : 0.35,
                        scale: active ? 1 : 0.92,
                        x: reviewDragX * (active ? 0.35 : 0.12)
                      }}
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                      onClick={() => {
                        if (!active) goToReview(idx);
                      }}
                      className={`relative flex w-full max-w-[540px] shrink-0 flex-col rounded-2xl border bg-slate-950/75 p-5 backdrop-blur-md sm:p-7 ${
                        active ? "z-10 cursor-grab active:cursor-grabbing" : "hidden cursor-pointer sm:flex sm:max-w-[280px] lg:max-w-[320px]"
                      }`}
                      style={{
                        borderColor: active ? "rgba(251,191,36,0.55)" : "rgba(71,85,105,0.45)",
                        boxShadow: active
                          ? "0 0 0 1px rgba(251,191,36,0.12), 0 20px 50px rgba(245,158,11,0.14)"
                          : "none"
                      }}
                    >
                      <Quote className="mb-3 text-amber-400" size={active ? 30 : 22} />
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, starIdx) => {
                            const filled = starIdx < Math.round(review.rating || 5);
                            return (
                              <Star
                                key={starIdx}
                                size={14}
                                className={filled ? "fill-amber-400 text-amber-400" : "text-slate-600"}
                              />
                            );
                          })}
                        </div>
                        {active ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                            <CheckCircle2 size={11} /> Verified Partner
                          </span>
                        ) : null}
                      </div>
                      <p className={`mb-6 flex-1 leading-relaxed text-slate-100 ${active ? "text-base sm:text-lg" : "line-clamp-5 text-sm"}`}>
                        “{review.quote}”
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-700/50 pt-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-400/30 bg-gradient-to-br from-amber-400/25 to-slate-800 text-xs font-bold text-amber-200">
                            {initials}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-white">{review.clientName}</p>
                            <p className="truncate text-xs text-slate-400 sm:text-sm">{roleLine}</p>
                          </div>
                        </div>
                        {review.projectName ? (
                          <span className="hidden shrink-0 rounded-full border border-slate-600/80 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 sm:inline-flex">
                            {review.projectName}
                          </span>
                        ) : null}
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            {reviews.length > 1 ? (
              <div className="mt-7 flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToReview(reviewIndex - 1);
                  }}
                  className="relative z-20 grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-900/70 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="flex items-center gap-2">
                  {reviews.map((review, idx) => (
                    <button
                      key={review._id || idx}
                      type="button"
                      aria-label={`Go to review ${idx + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToReview(idx);
                      }}
                      className="relative z-20 h-2 rounded-full transition-all"
                      style={{
                        width: idx === reviewIndex ? 28 : 8,
                        background: idx === reviewIndex ? "#f59e0b" : "rgba(148,163,184,0.35)"
                      }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={(e) => {
                    e.stopPropagation();
                    goToReview(reviewIndex + 1);
                  }}
                  className="relative z-20 grid h-10 w-10 place-items-center rounded-full border border-slate-700 bg-slate-900/70 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            ) : null}

            <div className="mt-14">
              <div className="mb-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-800" />
                <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500 sm:text-[11px]">
                  Trusted by leading teams and startups
                </p>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-slate-400 sm:gap-x-12">
                {trustedPartnerNames.map((name) => (
                  <span key={name} className="text-sm font-medium tracking-wide text-slate-400/90 sm:text-base">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section id="contact" className="py-20 px-6 relative z-10 overflow-x-hidden">
        <div className="max-w-5xl mx-auto w-full min-w-0">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 sm:mb-8 text-center bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}>
              Get In Touch
            </h2>
            <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">Have a project in mind or want to collaborate? Drop me a message and let&apos;s build something amazing together.</p>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 w-full min-w-0">
              <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative min-w-0 w-full bg-slate-900/50 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-slate-700/50 shadow-xl">
                {isSubmittingQuery ? (
                  <>
                    <div
                      className="absolute inset-0 z-10 rounded-2xl"
                      style={{ background: `rgba(${theme.primary}, 0.14)` }}
                    />
                    <div
                      className="absolute left-0 top-0 z-20 h-1 rounded-t-2xl animate-pulse"
                      style={{
                        width: "100%",
                        background: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))`
                      }}
                    />
                  </>
                ) : null}
                <form onSubmit={handleSubmit} className={`space-y-6 transition-opacity ${isSubmittingQuery ? "opacity-55 pointer-events-none" : "opacity-100"}`}>
                  <fieldset disabled={isSubmittingQuery} className="min-w-0">
                  <div className="my-2">
                    <label className="block text-slate-300 mb-4 text-sm">Your Name</label>
                    <motion.input whileFocus={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className=" mb-2 w-full min-w-0 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-opacity-100 transition-all" placeholder="John Doe" />
                  </div>
                  <div className="my-2">
                    <label className="block text-slate-300 mb-4 text-sm">Your Email</label>
                    <motion.input whileFocus={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="mb-2 w-full min-w-0 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-opacity-100 transition-all" placeholder="john@example.com" />
                  </div>
                  <div className="my-2">
                    <label className="block text-slate-300 mb-4 text-sm">Your Message</label>
                    <motion.textarea whileFocus={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required rows={5} className="mb-2 w-full min-w-0 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-opacity-100 transition-all resize-none" placeholder="Tell me about your project..." />
                  </div>
                  <motion.button type="submit" whileHover={{ scale: isSubmittingQuery ? 1 : 1.02 }} whileTap={{ scale: isSubmittingQuery ? 1 : 0.98 }} transition={{ type: "spring", stiffness: 400, damping: 17 }} className="w-full py-3 rounded-lg text-white font-medium flex items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed" style={{ background: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}>
                    <Send size={18} />
                    <span>{isSubmittingQuery ? "Sending..." : "Send Message"}</span>
                  </motion.button>
                  </fieldset>
                </form>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: "easeOut" }} className="space-y-6 sm:space-y-8 min-w-0 w-full">
                <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-slate-700/50 shadow-xl min-w-0">
                  <h3 className="text-xl font-bold text-slate-200 mb-6 text-center sm:text-left">Connect With Me</h3>
                  <div className="space-y-4">
                    {contactSocials.map((social, index) => {
                      const key = (social.icon || social.platformName || "").toLowerCase();
                      const Icon = socialIconByName[key] || socialIconByName[(social.platformName || "").toLowerCase()] || ExternalLink;
                      const displayValue = key === 'linkedin' || social.platformName?.toLowerCase() === 'linkedin'
                        ? "MS Tech"
                        : (social.url ? social.url.replace(/^https?:\/\/(www\.)?/, '').replace(/^mailto:/, '').replace(/^tel:/, '').replace(/\/$/, '') : "");

                      return (
                        <motion.a key={social.platformName || index} href={social.url || "#"} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, ease: "easeOut" }} whileHover={{ y: -2 }} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border border-slate-700/50 hover:border-opacity-100 transition-all group min-w-0" style={{ borderColor: `rgba(${theme.secondary}, 0.35)` }}>
                          <div className="p-3 rounded-lg shrink-0" style={{ background: `rgba(${theme.secondary}, 0.15)` }}>
                            <Icon style={{ color: `rgb(${theme.secondary})` }} size={24} strokeWidth={2} />
                          </div>
                          <div className="flex-1 min-w-0 overflow-hidden">
                            <p className="text-slate-400 text-sm">{social.platformName}</p>
                            <p className="text-slate-200 font-medium truncate">
                              {displayValue}
                            </p>
                          </div>
                          <ExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" style={{ color: `rgb(${theme.secondary})` }} size={18} />
                        </motion.a>
                      )
                    })}
                  </div>
                </div>

                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, ease: "easeOut" }} className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-5 sm:p-8 border border-slate-700/50 shadow-xl min-w-0">
                  <h3 className="text-xl font-bold text-slate-200 mb-4 text-center sm:text-left">Quick Info</h3>
                  <div className="space-y-3 text-slate-400 text-center sm:text-left">
                    <p>🌍 Available for remote and on-site collaborations</p>
                    <p>⚡ Dedicated support with quick response times</p>
                    <p>💼 Open to business partnerships and project collaborations</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {submitToast && (
          <motion.div
            key="submit-toast"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-6 right-6 z-[70] max-w-sm"
          >
            <div
              className="flex items-start gap-3 rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl"
              style={
                submitToast.type === "success"
                  ? {
                      background: `linear-gradient(135deg, rgba(${theme.primary}, 0.22), rgba(${theme.secondary}, 0.18))`,
                      borderColor: `rgba(${theme.primary}, 0.55)`,
                      boxShadow: `0 12px 40px rgba(${theme.primary}, 0.35)`
                    }
                  : {
                      background: "rgba(127, 29, 29, 0.35)",
                      borderColor: "rgba(248, 113, 113, 0.5)",
                      boxShadow: "0 12px 40px rgba(239, 68, 68, 0.3)"
                    }
              }
            >
              <span
                className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full"
                style={
                  submitToast.type === "success"
                    ? { backgroundImage: `linear-gradient(135deg, rgb(${theme.primary}), rgb(${theme.secondary}))` }
                    : { background: "rgb(239, 68, 68)" }
                }
              >
                {submitToast.type === "success" ? (
                  <CheckCircle2 size={16} className="text-white" />
                ) : (
                  <AlertCircle size={16} className="text-white" />
                )}
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">
                  {submitToast.type === "success" ? "Thank you!" : "Oops!"}
                </p>
                <p className="text-xs text-slate-200/90">{submitToast.text}</p>
              </div>
              <button
                onClick={() => setSubmitToast(null)}
                className="text-slate-300 transition-colors hover:text-white"
                aria-label="Dismiss notification"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
        {selectedProject !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setSelectedProject(null)}>
            <motion.div initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 50 }} onClick={(e) => e.stopPropagation()} className="relative bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-purple-500/30 shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <button onClick={() => setSelectedProject(null)} className="absolute top-3 right-3 z-10 bg-slate-800/80 hover:bg-slate-700 rounded-full p-2 text-slate-300 hover:text-white transition-colors">
                <X size={22} />
              </button>
              <div className="overflow-y-auto max-h-[90vh] custom-scrollbar">
                <div className="relative h-52 sm:h-80 md:h-96 bg-slate-950">
                  <motion.img key={currentImageIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} src={projects[selectedProject].images[currentImageIndex]} alt={projects[selectedProject].title} className="w-full h-full object-cover" />
                  {projects[selectedProject].images.length > 1 && (
                    <>
                      <button onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? projects[selectedProject].images.length - 1 : prev - 1))} className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 rounded-full p-2 sm:p-3 text-white transition-colors">
                        <ChevronLeft size={22} />
                      </button>
                      <button onClick={() => setCurrentImageIndex((prev) => (prev === projects[selectedProject].images.length - 1 ? 0 : prev + 1))} className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-800 rounded-full p-2 sm:p-3 text-white transition-colors">
                        <ChevronRight size={22} />
                      </button>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {projects[selectedProject].images.map((_, idx) => (
                          <button key={idx} onClick={() => setCurrentImageIndex(idx)} className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? "bg-purple-400 w-8" : "bg-slate-600 hover:bg-slate-500"}`} />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="p-5 sm:p-8">
                  <h2 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent mb-4" style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}>
                    {projects[selectedProject].title}
                  </h2>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {projects[selectedProject].tech.map((tech) => (
                      <span key={tech} className="px-4 py-2 rounded-full text-sm border" style={{ background: `rgba(${theme.primary}, 0.2)`, color: `rgb(${theme.primary})`, borderColor: `rgba(${theme.primary}, 0.3)` }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-slate-300 leading-relaxed">{projects[selectedProject].description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="py-12 px-6 border-t border-purple-500/20 bg-slate-900/50 relative z-10 overflow-x-hidden">
        <div className="max-w-4xl mx-auto w-full min-w-0 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-clip-text text-transparent mb-2" style={{ backgroundImage: `linear-gradient(to right, rgb(${theme.primary}), rgb(${theme.secondary}))` }}>
                MS Tech
              </h3>
              <p className="text-slate-400 text-sm">Digital Innovation Studio</p>
            </div>
            <div className="flex justify-center gap-6">
              {footerSocials.map((social) => {
                const key = (social.icon || social.platformName || "").toLowerCase();
                const Icon = socialIconByName[key] || ExternalLink;
                return (
                  <motion.a
                    key={social.platformName || key}
                    href={social.url || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className="transition-colors hover:opacity-100"
                    style={{ color: `rgb(${theme.secondary})`, opacity: 0.85 }}
                    aria-label={social.platformName}
                  >
                    <Icon size={24} strokeWidth={2} />
                  </motion.a>
                );
              })}
            </div>
          </div>
          <div className="mt-8 text-center text-slate-500 text-sm">© 2026 MS Tech</div>
        </div>
      </footer>
      </div>
    </>
  );
}
