import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";
import "./globals.css";
import Logo from "./components/Logo";

function App() {
  return (
    <div
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Header />

      <Logo />
      
      <Footer />
    </div>
  );
}

export default App;