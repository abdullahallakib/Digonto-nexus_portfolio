import { Schema, model, models, type Document, type Model, Types } from "mongoose";
import { seoSubSchema } from "./shared";

export interface JobDocument extends Document {
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: "full_time" | "part_time" | "contract" | "internship";
  workMode: "remote" | "hybrid" | "onsite";
  experienceLevel: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  salaryRange?: { min: number; max: number; currency: string };
  status: "open" | "closed" | "draft";
  closingDate?: Date;
  seo?: Record<string, unknown>;
}

const JobSchema = new Schema<JobDocument>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    department: { type: String, required: true, index: true },
    location: { type: String, required: true },
    employmentType: {
      type: String,
      enum: ["full_time", "part_time", "contract", "internship"],
      default: "full_time",
    },
    workMode: { type: String, enum: ["remote", "hybrid", "onsite"], default: "remote" },
    experienceLevel: { type: String, required: true },
    description: { type: String, required: true },
    responsibilities: [{ type: String }],
    requirements: [{ type: String }],
    niceToHave: [{ type: String }],
    salaryRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: "USD" },
    },
    status: { type: String, enum: ["open", "closed", "draft"], default: "draft", index: true },
    closingDate: { type: Date },
    seo: seoSubSchema,
  },
  { timestamps: true }
);
JobSchema.index({ status: 1, department: 1 });

export const Job: Model<JobDocument> = models.Job || model<JobDocument>("Job", JobSchema);

export interface ApplicationDocument extends Document {
  job: Types.ObjectId;
  applicantName: string;
  applicantEmail: string;
  applicantPhone?: string;
  resumeUrl: string;
  coverLetter?: string;
  portfolioLinks?: string[];
  status: "new" | "screening" | "interview" | "offer" | "rejected" | "hired";
  notes: { author?: Types.ObjectId; text: string; createdAt: Date }[];
  source?: string;
}

const ApplicationSchema = new Schema<ApplicationDocument>(
  {
    job: { type: Schema.Types.ObjectId, ref: "Job", required: true, index: true },
    applicantName: { type: String, required: true },
    applicantEmail: { type: String, required: true },
    applicantPhone: { type: String },
    resumeUrl: { type: String, required: true },
    coverLetter: { type: String },
    portfolioLinks: [{ type: String }],
    status: {
      type: String,
      enum: ["new", "screening", "interview", "offer", "rejected", "hired"],
      default: "new",
      index: true,
    },
    notes: [
      {
        author: { type: Schema.Types.ObjectId, ref: "Person" },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    source: { type: String },
  },
  { timestamps: true }
);

export const Application: Model<ApplicationDocument> =
  models.Application || model<ApplicationDocument>("Application", ApplicationSchema);
