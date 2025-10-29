import { useState } from "react";
export default function UploadAudioFile({ onFileSelect, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    if (onFileSelect && selected) onFileSelect(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const dropped = e.dataTransfer.files[0];
      setFile(dropped);
      if (onFileSelect && dropped) onFileSelect(dropped);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleUpload = async () => {
    setError("");
    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('language', 'hindi');
      formData.append('process_name', 'collection');
      try {
        const response = await fetch('http://127.0.0.1:6060/upload/', {
          method: 'POST',
          body: formData,
        });
        if (response.ok) {
          const result = await response.json();
          alert('Upload successful!');
          if (onUploadSuccess) onUploadSuccess(result);
        } else {
          setError('Upload failed. Please try again.');
        }
      } catch (err) {
        setError('Error uploading file. Please check your connection and try again.');
        console.error(err);
      }
    } else {
      setError("Please select a file first!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className={`shadow-lg rounded-2xl p-6 border border-gray-200 ${error ? 'bg-red-100' : 'bg-white'}`}>
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Upload a File
        </h2>

        {/* File input area with drag and drop */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition ${isDragging ? "border-blue-400 bg-blue-50" : "border-gray-300 hover:bg-gray-50"}`}
          onClick={() => document.getElementById("file-upload").click()}
        >
          <svg
            className="w-10 h-10 text-gray-400 mb-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M7 16V4a2 2 0 012-2h6a2 2 0 012 2v12m-5 4h.01M12 20h0"
            />
          </svg>
          <span className="text-sm text-gray-500">
            Click to upload or drag and drop
          </span>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Error message */}
        {error && (
          <div className="mt-3 text-sm text-red-700 font-semibold">
            {error}
          </div>
        )}

        {/* Upload button */}
        <button
          onClick={handleUpload}
          className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Upload
        </button>
      </div>
      {/* PlayUploadedAudio is now rendered only in Dashboard.jsx to avoid duplicates */}
    </div>
  );
}
