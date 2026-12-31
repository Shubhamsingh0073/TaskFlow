import mongoose, { Schema } from "mongoose";

const workspaceSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    members: [
      {
        type: Schema.Types.ObjectId,
        ref: "users",
      },
    ],
    workspaceStatus: {
      type: String,
      enum:["public","private"],
      required:true
    },
  },
  { timestamps: true },
);

export const workspace = mongoose.model("workspace", workspaceSchema);
