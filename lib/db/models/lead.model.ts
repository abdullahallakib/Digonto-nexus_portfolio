import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export interface LeadDocument extends Document {
  type: "contact" | "quote_request" | "newsletter";
  name?: string;
  email: string;
  company?: string;
  phone?: string;
  message?: string;
  budgetRange?: string;
  servicesInterested?: Types.ObjectId[];
  status: "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";
  assignedTo?: Types.ObjectId;
  utm?: { source?: string; medium?: string; campaign?: string };
  notes: { author?: Types.ObjectId; text: string; createdAt: Date }[];
}

const LeadSchema = new Schema<LeadDocument>(
  {
    type: { type: String, enum: ["contact", "quote_request", "newsletter"], required: true, index: true },
    name: { type: String },
    email: { type: String, required: true, index: true },
    company: { type: String },
    phone: { type: String },
    message: { type: String },
    budgetRange: { type: String },
    servicesInterested: [{ type: Schema.Types.ObjectId, ref: "Service" }],
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "proposal", "won", "lost"],
      default: "new",
      index: true,
    },
    assignedTo: { type: Schema.Types.ObjectId, ref: "Person" },
    utm: { source: String, medium: String, campaign: String },
    notes: [
      {
        author: { type: Schema.Types.ObjectId, ref: "Person" },
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);
LeadSchema.index({ status: 1, createdAt: -1 });

export const Lead: Model<LeadDocument> = models.Lead || model<LeadDocument>("Lead", LeadSchema);
