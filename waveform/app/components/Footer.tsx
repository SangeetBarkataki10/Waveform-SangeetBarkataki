// src/components/Footer.tsx

function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: "#000",
        padding: "16px 0",
        color: "#fff",
        textAlign: "center",
        fontSize: "20px",
        fontWeight: 600,
      }}
    >
      <a
        href="/"
        style={{
          color: "#fff",
          textDecoration: "none",
        }}
      >
        Waveform CS100 ©
      </a>
    </footer>
  );
}

export default Footer;
