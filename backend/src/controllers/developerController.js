import { Developer } from "../models/Developer.js";
import { generatePresignedDownloadUrl, uploadFile } from "../services/s3Service.js";

function isHttpUrl(value) {
  return typeof value === "string" && /^https?:\/\//i.test(value);
}

async function buildImageUrl(imageKeyOrUrl) {
  if (!imageKeyOrUrl) return "";
  if (isHttpUrl(imageKeyOrUrl) || imageKeyOrUrl.startsWith("/")) return imageKeyOrUrl;
  try {
    const signed = await generatePresignedDownloadUrl({ key: imageKeyOrUrl });
    return signed.downloadUrl;
  } catch (error) {
    console.warn(`[developers] could not sign image "${imageKeyOrUrl}": ${error.message}`);
    return "";
  }
}

function sortDevelopers(items) {
  return [...items].sort((a, b) => {
    const orderDiff = (b.sortOrder ?? 0) - (a.sortOrder ?? 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

async function serializeDeveloper(doc) {
  const developer = doc.toObject ? doc.toObject() : doc;
  const imageUrl = await buildImageUrl(developer.image);
  return {
    ...developer,
    imageKey: developer.image || "",
    image: imageUrl
  };
}

function parseExperience(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

function parseSkills(raw) {
  if (Array.isArray(raw)) return raw.filter(Boolean);
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export async function listDevelopers(_req, res) {
  const data = await Developer.find();
  const serialized = await Promise.all(sortDevelopers(data).map((item) => serializeDeveloper(item)));
  return res.json(serialized);
}

export async function listPublicDevelopers(_req, res) {
  const data = await Developer.find({ visible: true });
  const serialized = await Promise.all(sortDevelopers(data).map((item) => serializeDeveloper(item)));
  return res.json(serialized);
}

export async function getDeveloper(req, res) {
  const item = await Developer.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json(await serializeDeveloper(item));
}

export async function createDeveloper(req, res) {
  const uploaded = req.file ? await uploadFile(req.file) : null;
  const existingImage = typeof req.body.existingImage === "string" ? req.body.existingImage : "";
  const item = await Developer.create({
    name: req.body.name,
    role: req.body.role,
    bio: req.body.bio || "",
    skills: parseSkills(req.body.skills),
    experience: parseExperience(req.body.experience),
    image: uploaded?.key || existingImage || "",
    visible: req.body.visible !== false && req.body.visible !== "false",
    sortOrder: Number(req.body.sortOrder) || 0
  });
  return res.status(201).json(await serializeDeveloper(item));
}

export async function updateDeveloper(req, res) {
  const uploaded = req.file ? await uploadFile(req.file) : null;
  const existingImage = typeof req.body.existingImage === "string" ? req.body.existingImage : "";
  const item = await Developer.findByIdAndUpdate(
    req.params.id,
    {
      name: req.body.name,
      role: req.body.role,
      bio: req.body.bio || "",
      skills: parseSkills(req.body.skills),
      experience: parseExperience(req.body.experience),
      image: uploaded?.key || existingImage || "",
      visible: req.body.visible !== false && req.body.visible !== "false",
      sortOrder: Number(req.body.sortOrder) || 0
    },
    { new: true }
  );
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json(await serializeDeveloper(item));
}

export async function deleteDeveloper(req, res) {
  const item = await Developer.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json({ ok: true });
}
