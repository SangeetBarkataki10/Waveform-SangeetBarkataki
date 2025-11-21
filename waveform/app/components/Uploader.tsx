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
        <div className="flex flex-col items-center mt-20">
            <label 
            htmlFor="file-upload" 
            className="cursor-pointer bg-white text-black px-4 py-2 rounded shadow hover:bg-gray-200"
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

            { file && status === "success" && (
                <div className="mt-4 bg-gray-100 rounded p-4 shadow text-black items-center text-center">
                    <p>{file.name}</p>
                </div>
            )}
        </div>
    );
}

export default Uploader;