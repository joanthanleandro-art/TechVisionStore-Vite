import ProdutoCard from "./ProdutoCard";

function Vitrine({ produtos, onAdicionarCarrinho }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {produtos.map((produto) => (
        <ProdutoCard
          key={produto.id}
          produto={produto}
          onAdicionarCarrinho={onAdicionarCarrinho}
        />
      ))}
    </div>
  );
}

export default Vitrine;