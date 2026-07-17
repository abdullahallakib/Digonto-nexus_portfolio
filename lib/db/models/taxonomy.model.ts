import { Schema, model, models, type Document, type Model } from "mongoose";

export interface CategoryDocument extends Document {
  name: string;
  slug: string;
  description?: string;
}

const CategorySchema = new Schema<CategoryDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
  },
  { timestamps: true }
);

export const Category: Model<CategoryDocument> =
  models.Category || model<CategoryDocument>("Category", CategorySchema);

export interface TagDocument extends Document {
  name: string;
  slug: string;
}

const TagSchema = new Schema<TagDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

export const Tag: Model<TagDocument> = models.Tag || model<TagDocument>("Tag", TagSchema);
