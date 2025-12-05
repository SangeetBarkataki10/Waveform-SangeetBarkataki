"use client";

import { useState } from "react";

function SpliceForm() {
  const [highlightReelLength, setHighlightReelLength] = useState("");
  const [valid, setValid] = useState(true);

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHighlightReelLength(e.target.value);

    if (e.target.value !== "" && (!Number.isInteger(Number(e.target.value)) || Number(e.target.value) < 5 || Number(e.target.value) > 15)) {
        setValid(false);
    } else {
        setValid(true);
    }

    if (valid) {
        setHighlightReelLength(e.target.value);
    }
  };

  return (
    <div className="flex flex-col w-full items-center justify-center">
      <div className="flex w-full justify-center bg-[#99C8D5] px-4 py-2 shadow">
        <input
          id="splice-length"
          type="text"
          name="splice-length"
          onChange = {handleTyping}
          placeholder="Type highlight reel length (5-15 seconds)"
          className="placeholder:text-bold w-full bg-transparent text-center text-lg text-black placeholder:text-black/80 focus:outline-none"
        />
      </div>
      
      {!valid && (
        <p className="mt-2 text-red-600">Please enter a valid number between 5 and 15.</p>
    )}
    </div>

    
  );
}

export default SpliceForm;
