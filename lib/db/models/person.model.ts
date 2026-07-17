import { Schema, model, models, type Document, type Model } from "mongoose";

export interface PersonDocument extends Document {
  name: string;
  slug: string;
  title?: string;
  bio?: string;
  avatar?: string;
  roles: ("team_member" | "author" | "staff")[];
  socialLinks?: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    website?: string;
  };
  showOnAboutPage: boolean;
  order: number;
}

const PersonSchema = new Schema<PersonDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String },
    bio: { type: String },
    avatar: { type: String },
    roles: {
      type: [String],
      enum: ["team_member", "author", "staff"],
      default: [],
      index: true,
    },
    socialLinks: {
      linkedin: String,
      github: String,
      twitter: String,
      website: String,
    },
    showOnAboutPage: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Person: Model<PersonDocument> =
  models.Person || model<PersonDocument>("Person", PersonSchema);
