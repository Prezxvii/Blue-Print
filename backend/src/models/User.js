import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    
    // Onboarding fields
    aspiration: { type: String },
    experienceLevel: { type: String },
    timeCommitment: { type: Number },

    // Dashboard / recruiter metrics
    progress: { type: Number, default: 0 },
    completionRate: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    topSkills: { type: [String], default: [] },

    // Saved roadmap projects
    savedRoadmaps: [
      {
        title: String,
        slug: String,
        progress: Number,
        stepsCompleted: Number,
        totalSteps: Number,
        projectTitle: String,
        projectLink: String,
      }
    ],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
