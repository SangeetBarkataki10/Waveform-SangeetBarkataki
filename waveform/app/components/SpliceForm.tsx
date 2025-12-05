"use client";

import { useState } from "react";

function SpliceForm() {
  const [highlightReelLength, setHighlightReelLength] = useState("");

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHighlightReelLength(e.target.value);

    if (typeof e.target.value === "string") {
      setHighlightReelLength(e.target.value.slice(0, 3));
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex w-full justify-center bg-[#99C8D5] px-4 py-2 shadow">
        <input
          id="username"
          type="text"
          name="username"
          placeholder="Type highlight reel length (5-15 seconds)"
          className="placeholder:text-bold w-full bg-transparent text-center text-lg text-black placeholder:text-black/80 focus:outline-none"
        />
      </div>
    </div>
  );
}

export default SpliceForm;
