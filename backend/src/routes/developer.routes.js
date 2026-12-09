import { Router } from "express";
import {
  createDeveloper,
  deleteDeveloper,
  getDeveloper,
  listDevelopers,
  listPublicDevelopers,
  updateDeveloper
} from "../controllers/developerController.js";
import { requireAuth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { validateBody } from "../middleware/validate.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { developerSchema } from "../validators/contentValidators.js";

const router = Router();

function parseDeveloperForm(req, _res, next) {
  if (typeof req.body.skills === "string") {
    req.body.skills = req.body.skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  if (typeof req.body.experience === "string") {
    try {
      const parsed = JSON.parse(req.body.experience || "[]");
      req.body.experience = Array.isArray(parsed) ? parsed : [];
    } catch {
      req.body.experience = [];
    }
  }
  if (req.body.visible !== undefined && typeof req.body.visible === "string") {
    req.body.visible = req.body.visible === "true";
  }
  if (req.body.sortOrder !== undefined && typeof req.body.sortOrder === "string") {
    req.body.sortOrder = Number(req.body.sortOrder) || 0;
  }
  next();
}

router.get("/public", asyncHandler(listPublicDevelopers));
router.get("/", requireAuth, asyncHandler(listDevelopers));
router.get("/:id", requireAuth, asyncHandler(getDeveloper));
router.post("/", requireAuth, upload.single("image"), parseDeveloperForm, validateBody(developerSchema), asyncHandler(createDeveloper));
router.put("/:id", requireAuth, upload.single("image"), parseDeveloperForm, validateBody(developerSchema), asyncHandler(updateDeveloper));
router.delete("/:id", requireAuth, asyncHandler(deleteDeveloper));

export default router;
