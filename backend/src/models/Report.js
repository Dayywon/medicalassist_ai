import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    filePath: {
      type: String,
      required: true
    },
    mimeType: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    notes: {
      type: String,
      default: ""
    },
    aiSummary: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;
