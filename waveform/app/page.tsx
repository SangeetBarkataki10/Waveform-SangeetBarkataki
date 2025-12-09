"use client";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import "./App.css";
import "./globals.css";
import Logo from "./components/Logo";
import LogoImage from "../../img/Logo.png";
import CTA from "./components/CTA";
import MasterButton from "./components/MasterButton";
import Uploader from "./components/Uploader";
import About from "./components/About";
import ErrorMessage from "./components/ErrorMessage";
import { useState } from "react";

function App() {
  const [Error, setError] = useState<String | null> (null);
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />

      <main className="mt-15 mb-15 flex w-[40%] flex-1 flex-col items-center justify-start gap-5">
        <Logo img={LogoImage} />
        {Error === null ? <About /> : <ErrorMessage message={Error} />}
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
