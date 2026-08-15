import { Schema, model, models, type Document, type Model } from "mongoose";
import { seoSubSchema, STATUS_VALUES, type StatusValue } from "./shared";

export interface ServiceDocument extends Document {
  title: string;
  slug: string;
  category: string;
  icon: string;
  summary: string;
  description: string;
  deliverables: string[];
  order: number;
  status: StatusValue;
  seo?: Record<string, unknown>;
}

const ServiceSchema = new Schema<ServiceDocument>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    icon: { type: String, required: true },
    summary: { type: String, maxlength: 200, required: true },
    description: { type: String, required: true },
    deliverables: [{ type: String }],
    order: { type: Number, default: 0 },
    status: { type: String, enum: STATUS_VALUES, default: "published" },
    seo: seoSubSchema,
  },
  { timestamps: true }
);

export const Service: Model<ServiceDocument> =
  models.Service || model<ServiceDocument>("Service", ServiceSchema);
