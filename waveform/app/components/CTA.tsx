// src/components/Header.tsx
import Uploader from "./Uploader";
import SpliceForm from "./SpliceForm";
import MasterButton from "./MasterButton";

function CTA() {
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <Uploader />
      <SpliceForm />
      <MasterButton file={null} sliceLength={5} />  // Placeholder
    </div>
  );
}

export default CTA;
