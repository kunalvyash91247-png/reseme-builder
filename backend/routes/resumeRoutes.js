import express from "express";
import verifyToken from "../middleware/verifyToken.js";

import {
  createResume,
  getResume,
  updateResume,
  deleteResume,
} from "../controllers/resumeController.js";

const router = express.Router();

router.post("/", verifyToken, createResume);
router.get("/", verifyToken, getResume);
router.put("/:id", verifyToken, updateResume);
router.delete("/:id", verifyToken, deleteResume);

export default router;