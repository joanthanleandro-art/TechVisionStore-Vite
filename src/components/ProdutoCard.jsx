import { Link } from "react-router-dom";

const traduzirCategoria = (cat) => {
  const nomes = {
    smartphones: "Smartphones",
    laptops: "Notebooks",
    tablets: "Tablets",
    "mobile-accessories": "Acessórios",
  };
  return nomes[cat] || cat;
};

function ProdutoCard({ produto, onAdicionarCarrinho }) {
  return (
    <div
      style={{
        background: "white",
        color: "#111",
        width: "260px",
        borderRadius: "15px",
        padding: "15px",
        boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
      }}
    >
      <img
        src={produto.thumbnail || produto.images?.[0]}
        alt={produto.title}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/300x200?text=Produto";
        }}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>{produto.title}</h3>

      <p>Categoria: {traduzirCategoria(produto.category)}</p>

      <p
        style={{
          color: "#16a34a",
          fontWeight: "bold",
          fontSize: "24px",
        }}
      >
        R$ {Number(produto.price).toFixed(2)}
      </p>

      <button
        onClick={() => onAdicionarCarrinho(produto)}
        style={{
          width: "100%",
          padding: "10px",
          border: "none",
          borderRadius: "10px",
          background: "#2563eb",
          color: "white",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        🛒 Adicionar ao Carrinho
      </button>

      <Link to={`/produto/${produto.id}`} style={{ textDecoration: "none" }}>
        <button
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            border: "none",
            borderRadius: "10px",
            background: "#0f172a",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🔍 Ver Detalhes
        </button>
      </Link>
    </div>
  );
}

export default ProdutoCard;