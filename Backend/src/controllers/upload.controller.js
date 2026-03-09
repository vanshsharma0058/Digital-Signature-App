import uploadFile from "../config/imageKit.js";
import Document from "../models/document.model.js";

export async function uploadDocument(req, res) {
  try {
    const result = await uploadFile(req.file);

    console.log("=== ImageKit Response Debug ===");
    console.log("Full Result Object:", JSON.stringify(result, null, 2));
    console.log("Result.url:", result.url);
    console.log("Result.filePath:", result.filePath);
    console.log("All Result Keys:", Object.keys(result));

    const document = await Document.create({
      user: req.user.id,
      fileUrl: result.url,
    });

    console.log("Document Created:", document);

    return res.status(201).json({
      document,
      debug: {
        imageKitUrl: result.url,
        allKeys: Object.keys(result),
      },
    });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: error.message });
  }
}
