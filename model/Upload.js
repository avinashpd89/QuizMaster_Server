// models/Upload.js
import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
  {
    uploadType: {
      type: String, 
      enum: ["paragraph", "url", "image"],
      required: true,
    },

    paragraph: {
      type: String,
      default: null,
    },

    url: {
      type: String,
      default: null,
    },

    imageUrl: {
      type: String,
      default: null,   // if using cloud or drive link
    },

    originalFileName: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Upload", uploadSchema);
