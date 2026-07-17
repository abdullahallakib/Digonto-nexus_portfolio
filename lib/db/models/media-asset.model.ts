import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export interface MediaAssetDocument extends Document {
  publicId: string;
  url: string;
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  altText?: string;
  folder: string;
  tags: string[];
  uploadedBy?: Types.ObjectId;
  usedIn: { collection: string; documentId: Types.ObjectId }[];
}

const MediaAssetSchema = new Schema<MediaAssetDocument>(
  {
    publicId: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    format: { type: String },
    width: Number,
    height: Number,
    bytes: Number,
    altText: { type: String },
    folder: { type: String, default: "digonto-nexus" },
    tags: [{ type: String }],
    uploadedBy: { type: Schema.Types.ObjectId, ref: "Person" },
    usedIn: [{ collection: String, documentId: Schema.Types.ObjectId }],
  },
  { timestamps: true }
);

export const MediaAsset: Model<MediaAssetDocument> =
  models.MediaAsset || model<MediaAssetDocument>("MediaAsset", MediaAssetSchema);
