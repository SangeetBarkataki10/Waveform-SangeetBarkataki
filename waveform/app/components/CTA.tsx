// src/components/Header.tsx
import Uploader from "./Uploader";
import SpliceForm from "./SpliceForm";

function CTA() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Uploader />
      <SpliceForm />
    </div>
  );
}

export default CTA;
