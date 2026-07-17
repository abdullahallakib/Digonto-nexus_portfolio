import { Schema, model, models, type Document, type Model, Types } from "mongoose";
import { seoSubSchema } from "./shared";

export interface SiteSettingsDocument extends Document {
  siteName: string;
  tagline: string;
  defaultSeo?: Record<string, unknown>;
  socialLinks: { linkedin?: string; github?: string; twitter?: string; youtube?: string };
  contactEmail: string;
  navConfig?: Record<string, unknown>;
}

const SiteSettingsSchema = new Schema<SiteSettingsDocument>(
  {
    siteName: { type: String, default: "Digonto Nexus" },
    tagline: { type: String, default: "Building AI-Powered Software for Modern Businesses." },
    defaultSeo: seoSubSchema,
    socialLinks: { linkedin: String, github: String, twitter: String, youtube: String },
    contactEmail: { type: String, default: "hello@digontonexus.com" },
    navConfig: Schema.Types.Mixed,
  },
  { timestamps: true }
);

export const SiteSettings: Model<SiteSettingsDocument> =
  models.SiteSettings || model<SiteSettingsDocument>("SiteSettings", SiteSettingsSchema);

export interface RedirectDocument extends Document {
  source: string;
  destination: string;
  statusCode: 301 | 302;
}

const RedirectSchema = new Schema<RedirectDocument>(
  {
    source: { type: String, required: true, unique: true },
    destination: { type: String, required: true },
    statusCode: { type: Number, enum: [301, 302], default: 301 },
  },
  { timestamps: true }
);

export const Redirect: Model<RedirectDocument> =
  models.Redirect || model<RedirectDocument>("Redirect", RedirectSchema);

export interface AuditLogDocument extends Document {
  actor: Types.ObjectId;
  action: string;
  targetCollection?: string;
  targetId?: Types.ObjectId;
  metadata?: Record<string, unknown>;
}

const AuditLogSchema = new Schema<AuditLogDocument>(
  {
    actor: { type: Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    targetCollection: String,
    targetId: Schema.Types.ObjectId,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true }
);
AuditLogSchema.index({ createdAt: -1 });

export const AuditLog: Model<AuditLogDocument> =
  models.AuditLog || model<AuditLogDocument>("AuditLog", AuditLogSchema);
