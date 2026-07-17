import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export type UserRole = "superadmin" | "admin" | "editor" | "client";

export interface UserDocument extends Document {
  person?: Types.ObjectId;
  email: string;
  passwordHash?: string;
  role: UserRole;
  client?: Types.ObjectId;
  emailVerified?: Date;
  lastLoginAt?: Date;
}

const UserSchema = new Schema<UserDocument>(
  {
    person: { type: Schema.Types.ObjectId, ref: "Person" },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String },
    role: { type: String, enum: ["superadmin", "admin", "editor", "client"], required: true, index: true },
    client: { type: Schema.Types.ObjectId, ref: "Client" },
    emailVerified: { type: Date },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export const User: Model<UserDocument> = models.User || model<UserDocument>("User", UserSchema);
