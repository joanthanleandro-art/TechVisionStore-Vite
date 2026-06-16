import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ProdutoDetalhe() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    setCarregando(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Produto não encontrado");
        return res.json();
      })
      .then((data) => {
        setProduto(data);
        setCarregando(false);
      })
      .catch((err) => {
        setErro(err.message);
        setCarregando(false);
      });
  }, [id]);

  const estilo = {
    minHeight: "100vh",
    padding: "40px 30px",
    background:
      "radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)",
    color: "white",
  };

  if (carregando) {
    return (
      <div style={estilo}>
        <p style={{ textAlign: "center", fontSize: "20px" }}>
          ⏳ Carregando produto...
        </p>
      </div>
    );
  }

  if (erro || !produto) {
    return (
      <div style={estilo}>
        <p style={{ textAlign: "center", fontSize: "20px", color: "#f87171" }}>
          ❌ {erro || "Produto não encontrado."}
        </p>
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <Link to="/" style={{ color: "#60a5fa" }}>← Voltar para a loja</Link>
        </div>
      </div>
    );
  }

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
          background: "white",
          color: "#111",
          borderRadius: "20px",
          padding: "30px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <img
          src={produto.thumbnail}
          alt={produto.title}
          style={{
            width: "100%",
            height: "300px",
            objectFit: "cover",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        />

        <h1 style={{ fontSize: "26px", marginBottom: "8px" }}>
          {produto.title}
        </h1>

        <p style={{ color: "#64748b", marginBottom: "16px" }}>
          {produto.description}
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "20px" }}>
          <span
            style={{
              background: "#f0fdf4",
              color: "#16a34a",
              padding: "6px 14px",
              borderRadius: "20px",
              fontWeight: "bold",
              fontSize: "20px",
            }}
          >
            R$ {Number(produto.price).toFixed(2)}
          </span>

          <span
            style={{
              background: "#eff6ff",
              color: "#2563eb",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            ⭐ {produto.rating} / 5
          </span>

          <span
            style={{
              background: "#fefce8",
              color: "#854d0e",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            📦 Estoque: {produto.stock} unidades
          </span>
        </div>

        <p style={{ color: "#475569", fontSize: "14px" }}>
          <strong>Marca:</strong> {produto.brand} &nbsp;|&nbsp;
          <strong>Categoria:</strong> {produto.category}
        </p>
      </div>
    </div>
  );
}

export default ProdutoDetalhe;