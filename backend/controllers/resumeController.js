import Resume from "../models/Resume.js";

// ======================================================
// CREATE RESUME
// ======================================================

export const createResume = async (req, res) => {
  try {
    // Check existing resume

    const existingResume = await Resume.findOne({
      user: req.user.id,
    });

    if (existingResume) {
      return res.status(400).json({
        success: false,
        message: "Resume already exists",
      });
    }

    // Parse FormData

    const personalInfo = JSON.parse(req.body.personalInfo);
    const education = JSON.parse(req.body.education);
    const skills = JSON.parse(req.body.skills);
    const projects = JSON.parse(req.body.projects);
    const experience = JSON.parse(req.body.experience);
    const certifications = JSON.parse(req.body.certifications);

    // Save Photo Path

    if (req.file) {
      personalInfo.photo = `/uploads/profiles/${req.file.filename}`;
    } else {
      personalInfo.photo = "";
    }

    // Create Resume

    const resume = await Resume.create({
      user: req.user.id,

      personalInfo,

      summary: req.body.summary,

      education,

      skills,

      projects,

      experience,

      certifications,
    });

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      data: resume,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================================================
// GET RESUME
// ======================================================

export const getResume = async (req, res) => {

  try {

    const resume = await Resume.findOne({
      user: req.user.id,
    });

    if (!resume) {

      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });

    }

    res.status(200).json({
      success: true,
      data: resume,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ======================================================
// UPDATE RESUME
// ======================================================

export const updateResume = async (req, res) => {

  try {

    // Parse FormData

    const personalInfo = JSON.parse(req.body.personalInfo);
    const education = JSON.parse(req.body.education);
    const skills = JSON.parse(req.body.skills);
    const projects = JSON.parse(req.body.projects);
    const experience = JSON.parse(req.body.experience);
    const certifications = JSON.parse(req.body.certifications);

    // Old Resume

    const existingResume = await Resume.findOne({
      user: req.user.id,
    });

    if (!existingResume) {

      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });

    }

    // Update Photo

    if (req.file) {

      personalInfo.photo =
        `/uploads/profiles/${req.file.filename}`;

    } else {

      personalInfo.photo =
        existingResume.personalInfo.photo;

    }

    // Update Resume

    existingResume.personalInfo = personalInfo;
    existingResume.summary = req.body.summary;
    existingResume.education = education;
    existingResume.skills = skills;
    existingResume.projects = projects;
    existingResume.experience = experience;
    existingResume.certifications = certifications;

    await existingResume.save();

    res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      data: existingResume,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

// ======================================================
// DELETE RESUME
// ======================================================

export const deleteResume = async (req, res) => {

  try {

    const resume = await Resume.findOneAndDelete({
      user: req.user.id,
    });

    if (!resume) {

      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });

    }

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};