"use client";
import { ChangeEvent, use, useState } from "react";

type UploadStatus = "idle" | "uploading" | "success" | "error";

function Uploader() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    setFile(selectedFile);
  }

  function dummyUpload() {
    if (!file) return;

    setStatus("uploading");

    // Simulate an upload delay
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  }

  // async function uploadFile(file: File) {
  //     if (!file) return;

  //     setStatus("uploading");

  //     const formData = new FormData();
  //     formData.append("file", file);

  //     try {
  //         const response = await fetch("/api/upload", {
  //             method: "POST",
  //             body: formData,
  //         });

  //         if (response.ok) {
  //             setStatus("success");
  //         } else {
  //             setStatus("error");
  //         }
  //     } catch (error) {
  //         setStatus("error");
  //     }
  // }

  return (
    <div className="mt-20 flex flex-col items-center">
      <label
        htmlFor="file-upload"
        className="cursor-pointer rounded bg-white px-4 py-2 text-black shadow hover:bg-gray-200"
        onClick={() => setStatus("success")}
      >
        Upload a file
      </label>

      <input
        id="file-upload"
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      {file && status === "success" && (
        <div className="mt-4 items-center rounded bg-gray-100 p-4 text-center text-black shadow">
          <p>{file.name}</p>
        </div>
      )}
    </div>
  );
}

export default Uploader;
