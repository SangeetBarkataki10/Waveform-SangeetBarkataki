"use client";

import { useState } from "react";

interface MasterButtonProps {
    file : File | null;
    sliceLength : number | null;
}

function MasterButton({ file, sliceLength } : MasterButtonProps) {
    const [error, setError] = useState<string | null>(null);

    async function handleWaveformClick() {
        if (!file) {
            setError("Missing file (stub).");
            return;
        }

        if (!sliceLength || sliceLength <= 0) {
            setError("Please enter a valid highlight reel length.");
            return;
        }

        setError(null);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("slice_length", String(sliceLength));

        try {
            const response = await fetch("/api/waveform", {     // Replace with actual endpoint
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                setError("Backend error.");
                return;
            }

            const data = await response.json();

            if (!data || data === "") {
                setError("Processing failed.");
                return;
            }

            console.log("Processor result:", data);
        } catch (error) {
            console.error(error);
            setError("Failed to reach backend");
        }
    }

    return (
        <div className="flex w-full flex-col items-center">
                <button
                    onClick={handleWaveformClick}
                    className="w-full cursor-pointer bg-[#99C8D5] px-4 py-2 text-center text-[18px] text-black shadow hover:bg-[#76abba]"
                >
                    Waveform it!
                </button>
            {error && (
                <p className="text-red-600 font-semibold text-sm mt-1">
                    {error}
                </p>
            )}
        </div>
    );
}

export default MasterButton;
