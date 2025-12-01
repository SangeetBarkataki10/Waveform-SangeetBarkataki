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

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center gap-2">
        <Logo img={LogoImage} />
        <div className="flex flex-col items-center gap-2 text-black font-semibold">
          <br />
          <p className="text-center">Waveform is a web app that allows you to<br />
          bring your songs to life with the power of<br />
          visualizers and find the best snippet of<br />
          your songs. We offer stunning playback<br />
          visuals free of cost. Try it now for free!          
          </p>
          <br />
          {/* Buttons are currently placeholders right now */}
          <Button onClick={() => alert("Upload song button clicked, placeholder")} title="Upload your song" 
          /> <br />
          <Button onClick={() => alert("Type highlight reel length clicked, placeholder")} title = "Type highlight reel length"
          /> <br />
          <MasterButton 
            file={null}  // TODO: replace with real uploaded file
            sliceLength={5}  // TODO: replace with real highlight length
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
