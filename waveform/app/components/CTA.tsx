// src/components/Header.tsx
import Uploader from "./Uploader";
import SpliceForm from "./SpliceForm";

function CTA() {
  return (
    <div className="flex w-full flex-col items-center gap-5">
      <Uploader />
      <SpliceForm />
    </div>
  );
}

export default CTA;
