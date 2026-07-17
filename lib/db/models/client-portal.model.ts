import { Schema, model, models, type Document, type Model, Types } from "mongoose";

export interface ClientDocument extends Document {
  name: string;
  logo?: string;
  primaryContact?: Types.ObjectId;
  status: "active" | "onboarding" | "paused" | "offboarded";
}

const ClientSchema = new Schema<ClientDocument>(
  {
    name: { type: String, required: true },
    logo: { type: String },
    primaryContact: { type: Schema.Types.ObjectId, ref: "User" },
    status: { type: String, enum: ["active", "onboarding", "paused", "offboarded"], default: "onboarding" },
  },
  { timestamps: true }
);

export const Client: Model<ClientDocument> =
  models.Client || model<ClientDocument>("Client", ClientSchema);

export interface ProjectDocument extends Document {
  client: Types.ObjectId;
  name: string;
  description?: string;
  status: "planning" | "in_progress" | "review" | "delivered" | "on_hold";
  milestones: { title: string; dueDate?: Date; status: "pending" | "in_progress" | "done" }[];
  files: { name: string; url: string; uploadedAt: Date; uploadedBy?: Types.ObjectId }[];
  team: Types.ObjectId[];
}

const ProjectSchema = new Schema<ProjectDocument>(
  {
    client: { type: Schema.Types.ObjectId, ref: "Client", required: true, index: true },
    name: { type: String, required: true },
    description: String,
    status: {
      type: String,
      enum: ["planning", "in_progress", "review", "delivered", "on_hold"],
      default: "planning",
    },
    milestones: [
      { title: String, dueDate: Date, status: { type: String, enum: ["pending", "in_progress", "done"] } },
    ],
    files: [
      { name: String, url: String, uploadedAt: Date, uploadedBy: { type: Schema.Types.ObjectId, ref: "User" } },
    ],
    team: [{ type: Schema.Types.ObjectId, ref: "Person" }],
  },
  { timestamps: true }
);

export const Project: Model<ProjectDocument> =
  models.Project || model<ProjectDocument>("Project", ProjectSchema);

export interface MessageThreadDocument extends Document {
  project: Types.ObjectId;
  messages: { sender: Types.ObjectId; body: string; attachments?: string[]; createdAt: Date }[];
}

const MessageThreadSchema = new Schema<MessageThreadDocument>(
  {
    project: { type: Schema.Types.ObjectId, ref: "Project", required: true, index: true },
    messages: [
      {
        sender: { type: Schema.Types.ObjectId, ref: "User" },
        body: String,
        attachments: [String],
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export const MessageThread: Model<MessageThreadDocument> =
  models.MessageThread || model<MessageThreadDocument>("MessageThread", MessageThreadSchema);
