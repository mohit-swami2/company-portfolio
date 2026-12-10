import Joi from "joi";

export const projectSchema = Joi.object({
  name: Joi.string().required(),
  slug: Joi.string().required(),
  shortDescription: Joi.string().required(),
  detailedDescription: Joi.string().required(),
  liveLink: Joi.string().allow(""),
  techStack: Joi.array().items(Joi.string()).default([]),
  visible: Joi.boolean().optional(),
  featured: Joi.boolean().optional(),
  sortOrder: Joi.number().optional(),
  existingImages: Joi.array().items(Joi.string()).optional()
});

export const aboutSchema = Joi.object({
  title: Joi.string().required(),
  bio: Joi.string().required(),
  profileDetails: Joi.string().allow("")
});

export const socialSchema = Joi.object({
  platformName: Joi.string().required(),
  icon: Joi.string().required(),
  url: Joi.string().uri().required(),
  visible: Joi.boolean().optional()
});

export const querySchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  message: Joi.string().required(),
  sessionId: Joi.string().allow("")
});

export const queryStatusSchema = Joi.object({
  status: Joi.string().valid("seen", "unseen").required()
});

export const themeSchema = Joi.object({
  themeKey: Joi.string()
    .valid(
      "purpleCyan",
      "emeraldTeal",
      "sunsetOrange",
      "blueIndigo",
      "rosePink",
      "amberGold",
      "oceanSky",
      "limeMint",
      "violetMagenta",
      "crimsonCoral",
      "forestAqua",
      "slateNeon",
      "royalGold",
      "midnightCyan",
      "lavaGlow",
      "mintBerry",
      "copperTeal",
      "neonLime",
      "arcticBlue",
      "plumWine",
      "peachFuzz",
      "cyberPurple",
      "obsidianAmber",
      "skyLavender",
      "rubySun",
      "pineGold",
      "indigoMint",
      "aquaRose",
      "steelBlue",
      "mangoFire",
      "glacierGreen",
      "cosmicOrange",
      "graphiteAqua"
    )
    .required()
});

export const analyticsSchema = Joi.object({
  sessionId: Joi.string().required(),
  event: Joi.string().valid("start", "heartbeat", "end").required()
});

export const heroSchema = Joi.object({
  availabilityText: Joi.string().required(),
  headlineLine1: Joi.string().required(),
  headlineLine2: Joi.string().required(),
  introText: Joi.string().required(),
  primaryCtaLabel: Joi.string().required(),
  primaryCtaTarget: Joi.string().required(),
  secondaryCtaLabel: Joi.string().required(),
  secondaryCtaTarget: Joi.string().required(),
  resumeUrl: Joi.string().allow("").optional(),
  stats: Joi.array()
    .items(
      Joi.object({
        value: Joi.string().required(),
        label: Joi.string().required()
      })
    )
    .min(1)
    .required(),
  techMarquee: Joi.array().items(Joi.string().required()).min(1).required(),
  skills: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().required(),
        description: Joi.string().allow("").default(""),
        level: Joi.number().min(0).max(100).default(80),
        icon: Joi.string().allow("").default("code"),
        category: Joi.string().valid("main", "side").default("main")
      })
    )
    .optional()
});

export const clientReviewSchema = Joi.object({
  clientName: Joi.string().required(),
  clientRole: Joi.string().allow("").default(""),
  company: Joi.string().allow("").default(""),
  quote: Joi.string().required(),
  rating: Joi.number().min(1).max(5).default(5),
  projectName: Joi.string().allow("").default(""),
  visible: Joi.boolean().optional(),
  sortOrder: Joi.number().optional()
});

export const developerSchema = Joi.object({
  name: Joi.string().required(),
  role: Joi.string().required(),
  bio: Joi.string().allow("").default(""),
  skills: Joi.array().items(Joi.string()).default([]),
  experience: Joi.array()
    .items(
      Joi.object({
        company: Joi.string().required(),
        title: Joi.string().required(),
        duration: Joi.string().allow("").default(""),
        description: Joi.string().allow("").default("")
      })
    )
    .default([]),
  visible: Joi.boolean().optional(),
  sortOrder: Joi.number().optional(),
  existingImage: Joi.string().allow("").optional()
});
