import mongoose from "mongoose";

const ChitSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    color: { type: String, default: null }
  },
  { timestamps: true }
);

export default mongoose.model("Chit", ChitSchema);
