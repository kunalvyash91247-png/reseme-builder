import express from "express";

import verifyToken from "../middleware/verifyToken.js";

// Photo Upload ke time is line ko uncomment karenge
import upload from "../middleware/upload.js";

import {

  createResume,

  getResume,

  updateResume,

  deleteResume,

} from "../controllers/resumeController.js";

const router = express.Router();


// ==========================================
// Create Resume
// POST : /api/resume
// ==========================================

router.post(
  "/",
  verifyToken,
  upload.single("photo"),
  createResume
);


// ==========================================
// Get Logged In User Resume
// GET : /api/resume
// ==========================================

router.get(

  "/",

  verifyToken,

  getResume

);


// ==========================================
// Update Resume
// PUT : /api/resume
// ==========================================

router.put(
  "/",
  verifyToken,
  upload.single("photo"),
  updateResume
);


// ==========================================
// Delete Resume
// DELETE : /api/resume
// ==========================================

router.delete(

  "/",

  verifyToken,

  deleteResume

);

export default router;