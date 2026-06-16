import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MinhaConta() {
  const { usuario, logout } = useAuth();

  const estilo = {
    minHeight: "100vh",
    padding: "40px 30px",
    background:
      "radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)",
    color: "white",
  };

  return (
    <div style={estilo}>
      <Link
        to="/"
        style={{
          color: "#60a5fa",
          textDecoration: "none",
          fontSize: "15px",
          display: "inline-block",
          marginBottom: "30px",
        }}
      >
        ← Voltar para a loja
      </Link>

      <div
        style={{
          background: "#1e293b",
          borderRadius: "16px",
          padding: "32px",
          maxWidth: "480px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "72px",
            borderRadius: "50%",
            background: "#2563eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "32px",
            margin: "0 auto 16px",
          }}
        >
          👤
        </div>

        <h2 style={{ margin: "0 0 8px" }}>Olá, {usuario.nome}!</h2>
        <p style={{ color: "#94a3b8", marginBottom: "28px" }}>
          Você está logado na TechVision Store.
        </p>

        <div
          style={{
            background: "#0f172a",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "24px",
            textAlign: "left",
          }}
        >
          <p style={{ margin: "4px 0", fontSize: "14px", color: "#94a3b8" }}>
            👤 Usuário: <strong style={{ color: "white" }}>{usuario.nome}</strong>
          </p>
          <p style={{ margin: "4px 0", fontSize: "14px", color: "#94a3b8" }}>
            ✅ Status: <strong style={{ color: "#4ade80" }}>Ativo</strong>
          </p>
          <p style={{ margin: "4px 0", fontSize: "14px", color: "#94a3b8" }}>
            🏫 Instituição: <strong style={{ color: "white" }}>IFES — TADS</strong>
          </p>
        </div>

        <button
          onClick={logout}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#dc2626",
            color: "white",
            fontWeight: "bold",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          🚪 Sair da conta
        </button>
      </div>
    </div>
  );
}

export default MinhaConta;
