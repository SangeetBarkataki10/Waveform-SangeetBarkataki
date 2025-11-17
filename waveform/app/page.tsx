import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import "./globals.css";
import Logo from "./components/Logo";
import LogoImage from "../../img/Logo.png";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex flex-1 items-center justify-center">
        <Logo img={LogoImage} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
