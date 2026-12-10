import { ClientReview } from "../models/ClientReview.js";

function sortReviews(items) {
  return [...items].sort((a, b) => {
    const orderDiff = (b.sortOrder ?? 0) - (a.sortOrder ?? 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

function serializeReview(doc) {
  return doc.toObject ? doc.toObject() : doc;
}

export async function listClientReviews(_req, res) {
  const data = await ClientReview.find();
  return res.json(sortReviews(data).map(serializeReview));
}

export async function listPublicClientReviews(_req, res) {
  const data = await ClientReview.find({ visible: true });
  return res.json(sortReviews(data).map(serializeReview));
}

export async function getClientReview(req, res) {
  const item = await ClientReview.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json(serializeReview(item));
}

export async function createClientReview(req, res) {
  const item = await ClientReview.create({
    clientName: req.body.clientName,
    clientRole: req.body.clientRole || "",
    company: req.body.company || "",
    quote: req.body.quote,
    rating: Math.min(5, Math.max(1, Number(req.body.rating) || 5)),
    projectName: req.body.projectName || "",
    visible: req.body.visible !== false && req.body.visible !== "false",
    sortOrder: Number(req.body.sortOrder) || 0
  });
  return res.status(201).json(serializeReview(item));
}

export async function updateClientReview(req, res) {
  const item = await ClientReview.findByIdAndUpdate(
    req.params.id,
    {
      clientName: req.body.clientName,
      clientRole: req.body.clientRole || "",
      company: req.body.company || "",
      quote: req.body.quote,
      rating: Math.min(5, Math.max(1, Number(req.body.rating) || 5)),
      projectName: req.body.projectName || "",
      visible: req.body.visible !== false && req.body.visible !== "false",
      sortOrder: Number(req.body.sortOrder) || 0
    },
    { new: true }
  );
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json(serializeReview(item));
}

export async function deleteClientReview(req, res) {
  const item = await ClientReview.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  return res.json({ ok: true });
}
