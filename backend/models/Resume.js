import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    personalInfo: {
      photo: {
        type: String,
        default: "",
      },
      name: String,
      email: String,
      phone: String,
      address: String,
    },

    summary: String,

    education: [
      {
        college: String,
        degree: String,
        year: String,
      },
    ],

    skills: [String],

    projects: [
      {
        title: String,
        description: String,
      },
    ],

    experience: [
      {
        company: String,
        role: String,
        duration: String,
      },
    ],

    certifications: [String],
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);