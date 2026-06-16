import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import Vitrine from "./components/Vitrine";

function App() {
  const [produtos, setProdutos] = useState([]);
  const [pesquisa, setPesquisa] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [carrinho, setCarrinho] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((res) => res.json())
      .then((data) => setProdutos(data.products))
      .catch((erro) => console.error("Erro ao carregar produtos:", erro));
  }, []);

  const categoriasTecnologia = [
    "smartphones",
    "laptops",
    "tablets",
    "mobile-accessories",
  ];

  const produtosFiltrados = produtos.filter((produto) => {
    const busca = produto.title.toLowerCase().includes(pesquisa.toLowerCase());
    const categoriaValida =
      categoria === "Todas" || produto.category === categoria;
    return busca && categoriaValida && categoriasTecnologia.includes(produto.category);
  });

  const adicionarCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
  };

  const removerCarrinho = (index) => {
    const novoCarrinho = [...carrinho];
    novoCarrinho.splice(index, 1);
    setCarrinho(novoCarrinho);
  };

  const total = carrinho.reduce((soma, item) => soma + item.price, 0);

  return (
    <Layout>
      <div
        style={{
          background: "#1e293b",
          padding: "15px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        🛒 Itens no carrinho: {carrinho.length}
        <br />
        💰 Total: R$ {total.toFixed(2)}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Pesquisar produto..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            width: "300px",
          }}
        />

        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          style={{ padding: "12px", borderRadius: "10px", border: "none" }}
        >
          <option value="Todas">Todas</option>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Notebooks</option>
          <option value="tablets">Tablets</option>
          <option value="mobile-accessories">Acessórios</option>
        </select>
      </div>

      <Vitrine
        produtos={produtosFiltrados}
        onAdicionarCarrinho={adicionarCarrinho}
      />

      {carrinho.length > 0 && (
        <div
          style={{
            marginTop: "40px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>🛒 Carrinho</h2>

          {carrinho.map((item, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              {item.title} - R$ {Number(item.price).toFixed(2)}
              <button
                onClick={() => removerCarrinho(index)}
                style={{
                  marginLeft: "10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Remover
              </button>
            </div>
          ))}

          <h3>Total: R$ {total.toFixed(2)}</h3>
        </div>
      )}
    </Layout>
  );
}

export default App;