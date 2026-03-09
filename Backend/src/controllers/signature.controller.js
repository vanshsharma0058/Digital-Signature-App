import Signature from "../models/signature.model.js";
import Document from "../models/document.model.js";
import { loadPdfDocument } from "../config/pdfUtils.js";
import { PDFDocument, rgb } from "pdf-lib"; // rgb helper for color

export async function addSignature(req, res) {
  try {
    const { documentId, x, y, signatureText } = req.body;
    const userId = req.user.id;

    if (!documentId || x == null || y == null) {
      return res.status(400).json({
        message: "documentId, x and y are required",
      });
    }

    const document = await Document.findById(documentId);
    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    const signature = await Signature.create({
      user: userId,
      documentId,
      x,
      y,
      signatureText: signatureText || "",
    });

    return res.status(201).json({
      message: "Signature added",
      signature,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function finalizeSignature(req, res) {
  try {
    const { documentId } = req.params;
    const userId = req.user.id;

    // Validate documentId
    if (!documentId) {
      return res.status(400).json({
        message: "documentId is required",
      });
    }

    // Find the document
    const document = await Document.findById(documentId);
    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    // Verify the document belongs to the user
    if (document.user.toString() !== userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    // Find the signature for this document and user
    const signature = await Signature.findOne({
      documentId,
      user: userId,
    });

    if (!signature) {
      return res.status(404).json({ message: "Signature not found. Please add a signature first." });
    }

    // Download and load the PDF
   
    const pdfDoc = await loadPdfDocument(document.fileUrl);
    if (!pdfDoc) {
      throw new Error("PDF document failed to load");
    }

    // Get the first page
    const pages = pdfDoc.getPages();
    if (pages.length === 0) {
      throw new Error("Loaded PDF has no pages");
    }
    const firstPage = pages[0];

    // Add the signature text
    const textToDraw = signature.signatureText || "Signature";
    const { width, height } = firstPage.getSize();


// Convert % coordinates back to pixels
const x = (signature.x / 100) * width;
const y = height - (signature.y / 100) * height;

console.log("Converted coordinates:", { x, y });

firstPage.drawText(textToDraw, {
  x,
  y,
  size: 12,
  color: rgb(0, 0, 0),
});

    // Serialize the PDF to bytes
    const pdfBytes = await pdfDoc.save();
    console.log("PDF serialization complete, bytes length", pdfBytes.length);

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="signed_${documentId}.pdf"`);
    res.setHeader('Content-Length', pdfBytes.length);

    // Send the PDF
    res.send(Buffer.from(pdfBytes));

  } catch (error) {
    console.error("Error finalizing signature:", error);
    return res.status(500).json({ message: error.message });
  }
}
