import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)",
        color: "white",
        textAlign: "center",
        padding: "30px",
      }}
    >
      <h1 style={{ fontSize: "100px", margin: 0, lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: "24px", margin: "16px 0 8px" }}>
        Página não encontrada
      </h2>
      <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
        A rota que você acessou não existe na TechVision Store.
      </p>
      <Link
        to="/"
        style={{
          background: "#2563eb",
          color: "white",
          padding: "12px 28px",
          borderRadius: "10px",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "16px",
        }}
      >
        🏠 Voltar para a loja
      </Link>
    </div>
  );
}

export default NotFound;