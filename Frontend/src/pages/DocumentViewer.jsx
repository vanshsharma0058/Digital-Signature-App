import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const DocumentViewer = () => {
  const { id } = useParams();

  const [doc, setDoc] = useState(null);
  const [signature, setSignature] = useState(null);
  const [signatureText, setSignatureText] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pdfError, setPdfError] = useState(null);

  useEffect(() => {
    const fetchDoc = async () => {
      try {
        setLoading(true);
        setError(null);
        setPdfError(null);

        const res = await axios.get(
          `http://localhost:3000/api/fetch/document/${id}`,
          { withCredentials: true }
        );

        setDoc(res.data.document);
      } catch (err) {
        const message =
          err?.response?.data?.message || "Failed to load document";
        setError(message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoc();
  }, [id]);

  // Capture click position
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setSignature({ x, y });
  };

  // Save signature
  const saveSignature = async () => {
    if (!signature) {
      alert("Please click on the document to place signature");
      return;
    }

    if (!signatureText.trim()) {
      alert("Please enter your signature text");
      return;
    }

    try {
      await axios.post(
        "http://localhost:3000/api/signature/",
        {
          documentId: id,
          x: signature.x,
          y: signature.y,
          signatureText,
        },
        { withCredentials: true }
      );

      alert("Signature saved successfully");
      setSignature(null);
      setSignatureText("");
    } catch (err) {
      const message =
        err?.response?.data?.message || "Failed to save signature";
      alert(message);
      console.error(err);
    }
  };

  // Download signed PDF
  const downloadSignedPdf = async () => {
    try {
      const response = await axios.post(
        `http://localhost:3000/api/signature/finalize/${id}`,
        {},
        {
          withCredentials: true,
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], {
        type: "application/pdf",
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "signed-document.pdf";
      document.body.appendChild(link);
      link.click();

      window.URL.revokeObjectURL(url);
      link.remove();
    } catch (err) {
      const message =
        err?.response?.data?.message || "Failed to download signed PDF";
      alert(message);
      console.error(err);
    }
  };

  return (
    <div className="p-10 max-w-5xl mx-auto">

      <h1 className="text-2xl font-bold mb-6 text-white">
        Document Viewer
      </h1>

      {/* Errors */}
      {error && (
        <div className="bg-red-200 text-red-800 p-3 mb-4 rounded">
          {error}
        </div>
      )}

      {pdfError && (
        <div className="bg-red-200 text-red-800 p-3 mb-4 rounded">
          {pdfError}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <p className="text-white">Loading document...</p>
      )}

      {doc && !error && (
        <>
          {/* Signature Input */}
          <input
            type="text"
            placeholder="Type your signature"
            value={signatureText}
            onChange={(e) => setSignatureText(e.target.value)}
            className="border p-2 mb-4 w-full text-black bg-white rounded"
          />

          <p className="text-sm text-gray-400 mb-3">
            Click anywhere on the document to place your signature
          </p>

          {/* PDF Viewer */}
          <div className="flex justify-center">
            <div
              onClick={handleClick}
              className="relative border bg-white p-4 cursor-crosshair"
            >
              {doc.fileUrl ? (
                <Document
                  file={doc.fileUrl}
                  loading="Loading PDF..."
                  onLoadError={(err) => {
                    console.error(err);
                    setPdfError("Failed to load PDF");
                  }}
                >
                  <Page pageNumber={1} width={600} />
                </Document>
              ) : (
                <p className="text-red-500">
                  No file URL available
                </p>
              )}

              {/* Signature Preview */}
              {signature && (
                <div
                  style={{
                    position: "absolute",
                    left: `${signature.x}%`,
                    top: `${signature.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  className="border-2 border-dashed border-blue-500 bg-white px-4 py-2 rounded shadow"
                >
                  <div className="text-sm font-semibold text-gray-800">
                    {signatureText || "Your Signature"}
                  </div>
                  <div className="text-xs text-gray-500">
                    Signature
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-4">

            <button
              onClick={saveSignature}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Save Signature
            </button>

            <button
              onClick={downloadSignedPdf}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Download Signed PDF
            </button>

          </div>
        </>
      )}
    </div>
  );
};

export default DocumentViewer;