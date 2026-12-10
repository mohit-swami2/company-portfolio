import { Router } from "express";
import {
  createClientReview,
  deleteClientReview,
  getClientReview,
  listClientReviews,
  listPublicClientReviews,
  updateClientReview
} from "../controllers/clientReviewController.js";
import { requireAuth } from "../middleware/auth.js";
import { validateBody } from "../middleware/validate.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { clientReviewSchema } from "../validators/contentValidators.js";

const router = Router();

function parseReviewBody(req, _res, next) {
  if (req.body.visible !== undefined && typeof req.body.visible === "string") {
    req.body.visible = req.body.visible === "true";
  }
  if (req.body.sortOrder !== undefined && typeof req.body.sortOrder === "string") {
    req.body.sortOrder = Number(req.body.sortOrder) || 0;
  }
  if (req.body.rating !== undefined && typeof req.body.rating === "string") {
    req.body.rating = Number(req.body.rating) || 5;
  }
  next();
}

router.get("/public", asyncHandler(listPublicClientReviews));
router.get("/", requireAuth, asyncHandler(listClientReviews));
router.get("/:id", requireAuth, asyncHandler(getClientReview));
router.post("/", requireAuth, parseReviewBody, validateBody(clientReviewSchema), asyncHandler(createClientReview));
router.put("/:id", requireAuth, parseReviewBody, validateBody(clientReviewSchema), asyncHandler(updateClientReview));
router.delete("/:id", requireAuth, asyncHandler(deleteClientReview));

export default router;
