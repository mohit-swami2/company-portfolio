import mongoose from "mongoose";

const clientReviewSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    clientRole: { type: String, default: "", trim: true },
    company: { type: String, default: "", trim: true },
    quote: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    projectName: { type: String, default: "", trim: true },
    visible: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const ClientReview = mongoose.model("ClientReview", clientReviewSchema);
