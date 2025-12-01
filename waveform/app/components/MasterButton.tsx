"use client";

import { useState } from "react";
import Button from "./Button";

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
        <div className="flex flex-col items-center w-full">
            {error && (
                <p className="text-red-600 font-semibold text-sm mb-1">{error}</p>
            )}
            <Button title="Waveform it!" onClick={handleWaveformClick} />
        </div>
    );
}

export default MasterButton;
