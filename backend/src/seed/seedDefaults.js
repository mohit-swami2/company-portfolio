import bcrypt from "bcryptjs";
import { AdminUser } from "../models/AdminUser.js";
import { About } from "../models/About.js";
import { EmailTemplate } from "../models/EmailTemplate.js";
import { ThemeSetting } from "../models/ThemeSetting.js";
import { HeroSetting, COMPANY_SERVICES } from "../models/HeroSetting.js";
import { ClientReview } from "../models/ClientReview.js";

const DEFAULT_REVIEWS = [
  {
    clientName: "Ananya Mehta",
    clientRole: "Founder",
    company: "Speakesy",
    quote:
      "MS Tech turned our communication platform vision into a polished product. The team delivered real-time features on schedule and the app feels rock solid under load.",
    rating: 5,
    projectName: "Speakesy",
    visible: true,
    sortOrder: 30
  },
  {
    clientName: "Rahul Kapoor",
    clientRole: "Product Lead",
    company: "Influbee",
    quote:
      "From architecture to Play Store launch, MS Tech owned every detail of Influbee. Performance, payments, and the creator workflows all landed exactly as we needed.",
    rating: 5,
    projectName: "Influbee",
    visible: true,
    sortOrder: 20
  },
  {
    clientName: "Priya Nair",
    clientRole: "Operations Director",
    company: "Gymweek",
    quote:
      "Working with MS Tech felt like adding an in-house engineering squad. Gymweek's booking and membership flows are smoother, faster, and easier for our staff to run.",
    rating: 5,
    projectName: "Gymweek",
    visible: true,
    sortOrder: 10
  }
];

export async function seedDefaults() {
  const adminEmail = "admin@mstech.com";
  const existingAdmin = await AdminUser.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("ChangeMe123!", 10);
    await AdminUser.create({ email: adminEmail, passwordHash, role: "admin" });
    console.log("Seeded default admin user");
  }

  const templates = [
    {
      key: "password-reset",
      subject: "Reset your dashboard password",
      html: `
        <div style="font-family:Arial,sans-serif;background:#0f172a;padding:24px;color:#e2e8f0;">
          <h2 style="color:#a78bfa;">Password Reset</h2>
          <p>Hello {{email}},</p>
          <p>Click the button below to reset your password. This link expires in 30 minutes.</p>
          <a href="{{reset_url}}" style="display:inline-block;padding:10px 16px;background:linear-gradient(to right,#9333ea,#06b6d4);color:#fff;text-decoration:none;border-radius:8px;">Reset Password</a>
        </div>
      `
    },
    {
      key: "new-query-alert",
      subject: "New Contact Query Received",
      html: `
        <div style="font-family:Arial,sans-serif;background:#0f172a;padding:24px;color:#e2e8f0;">
          <h2 style="color:#06b6d4;">New Query Alert</h2>
          <p><strong>Name:</strong> {{name}}</p>
          <p><strong>Email:</strong> {{email}}</p>
          <p><strong>Message:</strong> {{message}}</p>
          <p><small>Received at: {{created_at}}</small></p>
        </div>
      `
    }
  ];

  for (const t of templates) {
    const exists = await EmailTemplate.findOne({ key: t.key });
    if (!exists) await EmailTemplate.create(t);
  }

  const about = await About.findOne();
  if (!about) {
    await About.create({
      title: "About Me",
      bio: "We are a team of backend-focused full stack engineers who love shipping reliable systems",
      profileDetails: "Backend specialist, focused on reliability and scale."
    });
  }

  const theme = await ThemeSetting.findOne({ key: "default" });
  if (!theme) {
    await ThemeSetting.create({
      key: "default",
      themeKey: "purpleCyan"
    });
  }

  const hero = await HeroSetting.findOne({ key: "default" });
  if (!hero) {
    await HeroSetting.create({
      key: "default",
      availabilityText: "Available for new projects",
      headlineLine1: "Backend that scales.",
      headlineLine2: "Frontend that delights.",
      introText:
        "We are a team of backend-focused full stack engineers who love shipping reliable systems",
      primaryCtaLabel: "View my work",
      primaryCtaTarget: "projects",
      secondaryCtaLabel: "Let's talk",
      secondaryCtaTarget: "contact",
      resumeUrl: "",
      stats: [
        { value: "100k+", label: "Users served" },
        { value: "5+", label: "Years building" },
        { value: "20+", label: "Projects shipped" }
      ],
      techMarquee: ["Node.js", "React", "React Native", "Flutter", "MongoDB", "Express", "TypeScript", "AWS", "Docker", "PostgreSQL", "Next.js", "GraphQL"],
      skills: COMPANY_SERVICES
    });
  } else {
    const looksLikeLegacySkills = Array.isArray(hero.skills)
      && hero.skills.some((item) => item?.name === "Node.js" && !item?.description);
    if (looksLikeLegacySkills) {
      hero.skills = COMPANY_SERVICES;
      await hero.save();
      console.log("Migrated hero skills to company services");
    }
  }

  const reviewCount = await ClientReview.countDocuments();
  if (reviewCount === 0) {
    await ClientReview.insertMany(DEFAULT_REVIEWS);
    console.log("Seeded default client reviews");
  }
}
