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
    <div className="flex w-full flex-col items-center">
      <label
        htmlFor="file-upload"
        className="w-full cursor-pointer bg-[#99C8D5] px-4 py-2 text-center text-[18px] text-black shadow hover:bg-[#76abba]"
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
        <div className="mt-4 w-full items-center rounded bg-[#85cbdf] p-4 text-center font-bold text-black shadow">
          <p>{file.name}</p>
        </div>
      )}
    </div>
  );
}

export default Uploader;
