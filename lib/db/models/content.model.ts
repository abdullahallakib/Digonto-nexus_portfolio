import { Schema, model, models, type Document, type Model, Types } from "mongoose";
import { seoSubSchema, baseContentOptions, STATUS_VALUES, type StatusValue } from "./shared";

export interface ContentDocument extends Document {
  kind: "blog" | "case_study" | "portfolio";
  title: string;
  slug: string;
  excerpt?: string;
  coverImage: string;
  gallery?: string[];
  author?: Types.ObjectId;
  categories: Types.ObjectId[];
  tags: Types.ObjectId[];
  status: StatusValue;
  featured: boolean;
  publishedAt?: Date;
  seo?: Record<string, unknown>;
}

const ContentSchema = new Schema<ContentDocument>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, maxlength: 300 },
    coverImage: { type: String, required: true },
    gallery: [{ type: String }],
    author: { type: Schema.Types.ObjectId, ref: "Person" },
    categories: [{ type: Schema.Types.ObjectId, ref: "Category" }],
    tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
    status: { type: String, enum: STATUS_VALUES, default: "draft", index: true },
    featured: { type: Boolean, default: false },
    publishedAt: { type: Date, index: true },
    seo: seoSubSchema,
  },
  baseContentOptions
);

ContentSchema.index({ status: 1, publishedAt: -1 });
ContentSchema.index({ title: "text", excerpt: "text" });

export const Content: Model<ContentDocument> =
  models.Content || model<ContentDocument>("Content", ContentSchema);

export const BlogPost =
  models.blog ||
  Content.discriminator(
    "blog",
    new Schema({
      content: { type: String, required: true },
      editorState: { type: Schema.Types.Mixed },
      readingTimeMinutes: { type: Number, default: 5 },
    })
  );

export const CaseStudy =
  models.case_study ||
  Content.discriminator(
    "case_study",
    new Schema({
      client: { type: String, required: true },
      industry: { type: String },
      challenge: { type: String, required: true },
      solution: { type: String, required: true },
      results: [{ label: String, value: String, improvement: String }],
      techStack: [{ type: String }],
      timeline: { type: String },
      testimonial: {
        quote: String,
        authorName: String,
        authorTitle: String,
      },
      pdfAsset: { type: String },
      relatedPortfolio: { type: Schema.Types.ObjectId, ref: "Content" },
    })
  );

export const PortfolioProject =
  models.portfolio ||
  Content.discriminator(
    "portfolio",
    new Schema({
      description: { type: String, required: true },
      businessProblem: { type: String, required: true },
      solution: { type: String, required: true },
      features: [{ type: String }],
      architecture: [{ type: String }],
      client: { type: String },
      industry: { type: String },
      techStack: [{ type: String }],
      liveUrl: { type: String },
      githubUrl: { type: String },
      businessValue: [{ label: String, value: String }],
      relatedCaseStudy: { type: Schema.Types.ObjectId, ref: "Content" },
      order: { type: Number, default: 0 },
    })
  );
