import { Schema } from "mongoose";

export const seoSubSchema = new Schema(
  {
    metaTitle: { type: String, maxlength: 70 },
    metaDescription: { type: String, maxlength: 160 },
    ogImage: { type: String },
    canonicalUrl: { type: String },
    noindex: { type: Boolean, default: false },
  },
  { _id: false }
);

export const STATUS_VALUES = ["draft", "published", "archived"] as const;
export type StatusValue = (typeof STATUS_VALUES)[number];

export const baseContentOptions = {
  timestamps: true,
  discriminatorKey: "kind",
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
};
