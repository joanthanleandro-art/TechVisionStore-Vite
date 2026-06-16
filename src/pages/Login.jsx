import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleLogin = () => {
    const sucesso = login(nome, senha);
    if (sucesso) {
      navigate("/minha-conta");
    } else {
      setErro("Usuário ou senha incorretos.");
    }
  };

  const estilo = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background:
      "radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)",
    color: "white",
    padding: "30px",
  };

  return (
    <div style={estilo}>
      <h1 style={{ fontSize: "32px", marginBottom: "8px" }}>
        🖥️ TechVision Store
      </h1>
      <p style={{ color: "#94a3b8", marginBottom: "30px" }}>
        Faça login para acessar sua conta
      </p>

      <div
        style={{
          background: "#1e293b",
          padding: "32px",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div>
          <label style={{ fontSize: "13px", color: "#94a3b8" }}>Usuário</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="aluno"
            style={{
              width: "100%",
              padding: "10px 12px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "none",
              fontSize: "15px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: "13px", color: "#94a3b8" }}>Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="1234"
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            style={{
              width: "100%",
              padding: "10px 12px",
              marginTop: "6px",
              borderRadius: "8px",
              border: "none",
              fontSize: "15px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {erro && (
          <p style={{ color: "#f87171", fontSize: "13px", margin: 0 }}>
            ❌ {erro}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#2563eb",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "4px",
          }}
        >
          Entrar
        </button>

        <Link
          to="/"
          style={{
            textAlign: "center",
            color: "#60a5fa",
            fontSize: "13px",
            textDecoration: "none",
          }}
        >
          ← Voltar para a loja
        </Link>
      </div>

      <p style={{ color: "#475569", fontSize: "12px", marginTop: "20px" }}>
        Usuário de teste: <strong style={{ color: "#94a3b8" }}>aluno</strong> / Senha:{" "}
        <strong style={{ color: "#94a3b8" }}>1234</strong>
      </p>
    </div>
  );
}

export default Login;
