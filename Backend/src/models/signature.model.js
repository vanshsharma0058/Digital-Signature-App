import mongoose from "mongoose";

const signatureSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  documentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Document",
    required: true,
  },
  x: {
    type: Number,
    required: true,
  },
  y: {
    type: Number,
    required: true,
  },
  signatureText: {
    type: String,
    default: "",
  },
});

const Signature = mongoose.model("Signature", signatureSchema);
export default Signature;
