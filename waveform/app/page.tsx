import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import "./globals.css";
import Logo from "./components/Logo";
import LogoImage from "../../img/Logo.png";
import CTA from "./components/CTA";

function App() {
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Header />

      <main className="flex flex-1 flex-col items-center pt-20 w-2/3">
        <Logo img={LogoImage} />

        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
