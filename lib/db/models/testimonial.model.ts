import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export interface TestimonialDocument extends Document {
  quote: string;
  authorName: string;
  authorTitle: string;
  authorCompany: string;
  authorAvatar?: string;
  relatedContent?: Types.ObjectId;
  featured: boolean;
}

const TestimonialSchema = new Schema<TestimonialDocument>(
  {
    quote: { type: String, required: true },
    authorName: { type: String, required: true },
    authorTitle: { type: String, required: true },
    authorCompany: { type: String, required: true },
    authorAvatar: { type: String },
    relatedContent: { type: Schema.Types.ObjectId, ref: "Content" },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Testimonial: Model<TestimonialDocument> =
  models.Testimonial || model<TestimonialDocument>("Testimonial", TestimonialSchema);
