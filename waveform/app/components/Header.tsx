// src/components/Header.tsx
import Link from "next/link";

function Header() {
  return (
    <header className="w-full bg-black py-4 text-center text-lg font-semibold text-white">
      <Link href="/" className="text-white no-underline">
        Waveform
      </Link>
    </header>
  );
}

export default Header;
