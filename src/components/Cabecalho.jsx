import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Cabecalho() {
  const { usuario, logout } = useAuth();

  return (
    <header>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <h1 style={{ fontSize: "42px", margin: 0 }}>
          🖥️ TechVision Store
        </h1>

        <div>
          {usuario ? (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ color: "#94a3b8", fontSize: "14px" }}>
                👤 {usuario.nome}
              </span>
              <Link to="/minha-conta" style={{ textDecoration: "none" }}>
                <button
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#1e293b",
                    color: "white",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                >
                  Minha Conta
                </button>
              </Link>
              <button
                onClick={logout}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#dc2626",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                🚪 Sair
              </button>
            </div>
          ) : (
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button
                style={{
                  padding: "8px 20px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#2563eb",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "bold",
                }}
              >
                🔑 Entrar
              </button>
            </Link>
          )}
        </div>
      </div>

      <p style={{ textAlign: "center", marginBottom: "30px" }}>
        Sua loja de tecnologia e informática
      </p>
    </header>
  );
}

export default Cabecalho;