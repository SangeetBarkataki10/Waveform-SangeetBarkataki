import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import "./globals.css";
import Logo from "./components/Logo";
import LogoImage from "../../img/Logo.png";
import CTA from "./components/CTA";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex flex-col flex-1 items-center justify-start">
        <Logo img={LogoImage} />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
