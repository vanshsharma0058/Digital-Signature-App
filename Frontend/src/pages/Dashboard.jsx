import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [docs, setDocs] = useState([]);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  // Later you can fetch user documents from your backend here
  useEffect(() => {
    const fetchDocs = async () => {
      const res = await axios.get("http://localhost:3000/api/fetch/document", {
        withCredentials: true,
      });

      setDocs(res.data.documents);
    };

    fetchDocs();
  }, []);
  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://localhost:3000/api/file/upload", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Document uploaded successfully");
      setFile(null);
      window.location.reload();
    } catch (error) {
      const message = error?.response?.data?.message || "Upload failed";
      alert(message);
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="my-6">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          disabled={uploading}
          className="text-sm text-slate-300 border border-slate-700 rounded bg-slate-900 px-3 py-2"
        />

        <button
          onClick={handleUpload}
          disabled={uploading}
          className="bg-blue-500 text-white px-4 py-2 ml-3 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      <h2 className="text-xl mb-4">My Documents</h2>

      <div className="space-y-3">
        {docs.map((doc) => (
          <div key={doc._id} className="border p-4 flex justify-between">
            <p>Document #{doc._id}</p>

            <Link to={`/document/${doc._id}`} className="text-blue-500">
              Open
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
