import { API_BASE } from "@/lib/api";
import type { QueryRecord } from "./types";

export const TWO_DAYS_MS = 2 * 24 * 60 * 60 * 1000;

export function projectImageSrc(urlOrPath: string) {
  if (!urlOrPath) return "";
  if (urlOrPath.startsWith("http")) return urlOrPath;
  return `${API_BASE.replace(/\/api$/, "")}${urlOrPath}`;
}

export function matchesSearch(query: string, ...fields: (string | undefined)[]) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return fields.some((f) => (f || "").toLowerCase().includes(q));
}

export function daysSince(dateStr?: string) {
  if (!dateStr) return 0;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / (24 * 60 * 60 * 1000));
}

export function isPendingQuery(q: QueryRecord) {
  return q.status !== "seen";
}

export function isStalePendingQuery(q: QueryRecord) {
  if (!isPendingQuery(q) || !q.createdAt) return false;
  return Date.now() - new Date(q.createdAt).getTime() >= TWO_DAYS_MS;
}

export const emptyProjectForm = () => ({
  name: "",
  slug: "",
  shortDescription: "",
  detailedDescription: "",
  liveLink: "",
  techStack: "",
  visible: true,
  imageFiles: [] as File[],
  existingImageKeys: [] as string[]
});

export const emptySocialForm = () => ({
  platformName: "",
  icon: "linkedin",
  url: "",
  visible: true
});

export const emptyDeveloperForm = () => ({
  name: "",
  role: "",
  bio: "",
  skills: "",
  experienceInput: "",
  visible: true,
  sortOrder: 0,
  imageFile: null as File | null,
  existingImageKey: ""
});

export const emptyReviewForm = () => ({
  clientName: "",
  clientRole: "",
  company: "",
  quote: "",
  rating: 5,
  projectName: "",
  visible: true,
  sortOrder: 0
});

export function formatExperienceInput(
  experience?: { company: string; title: string; duration?: string; description?: string }[]
) {
  if (!Array.isArray(experience) || !experience.length) return "";
  return experience
    .map((item) =>
      [item.company, item.title, item.duration || "", item.description || ""].join(" | ")
    )
    .join("\n");
}

export function parseExperienceInput(raw: string) {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [company, title, duration, ...rest] = line.split("|").map((part) => part.trim());
      return {
        company: company || "",
        title: title || "",
        duration: duration || "",
        description: rest.join(" | ").trim()
      };
    })
    .filter((item) => item.company && item.title);
}
