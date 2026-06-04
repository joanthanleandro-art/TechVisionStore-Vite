import { useState } from 'react';
import celular from './assets/celular.jpeg';
import monitor from './assets/monitor.jpeg';
import notebook from './assets/notebook.jpeg';
import teclado from './assets/teclado.jpeg';

function App() {
  const [pesquisa, setPesquisa] = useState('');
  const [carrinho, setCarrinho] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false);

  const produtos = [
    { id: 1, nome: 'Celular', imagem: celular, preco: 1999.9 },
    { id: 2, nome: 'Monitor', imagem: monitor, preco: 1299.9 },
    { id: 3, nome: 'Notebook', imagem: notebook, preco: 4999.9 },
    { id: 4, nome: 'Teclado', imagem: teclado, preco: 299.9 }
  ];

  const adicionarCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
  };

  const removerCarrinho = (index) => {
    const novo = [...carrinho];
    novo.splice(index, 1);
    setCarrinho(novo);
  };

  const toggleFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((fav) => fav !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(pesquisa.toLowerCase())
  );

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco,
    0
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '30px',
        background:
          'radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)',
        color: 'white'
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <h1
          style={{
            fontSize: '42px',
            textShadow: '0 0 20px #60a5fa'
          }}
        >
          🛍️ TechVision Store
        </h1>

        <button
          onClick={() =>
            setMostrarCarrinho(!mostrarCarrinho)
          }
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '15px',
            borderRadius: '12px',
            cursor: 'pointer'
          }}
        >
          🛒 {carrinho.length} | R$ {total.toFixed(2)}
        </button>
      </div>

      {/* Banner */}
      <div
        style={{
          background:
            'linear-gradient(45deg,#2563eb,#06b6d4)',
          padding: '30px',
          borderRadius: '20px',
          marginBottom: '30px'
        }}
      >
        <h2>⚡ Promoções TechVision</h2>
        <p>
          Os melhores eletrônicos com preços
          especiais!
        </p>
      </div>

      {/* Pesquisa */}
      <input
        type="text"
        placeholder="🔍 Pesquisar produtos..."
        value={pesquisa}
        onChange={(e) =>
          setPesquisa(e.target.value)
        }
        style={{
          width: '100%',
          maxWidth: '500px',
          padding: '12px',
          borderRadius: '10px',
          border: 'none',
          marginBottom: '30px',
          fontSize: '16px'
        }}
      />

      {/* Produtos */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '25px'
        }}
      >
        {produtosFiltrados.map((produto) => (
          <div
            key={produto.id}
            style={{
              background:
                'rgba(255,255,255,0.95)',
              color: '#111',
              borderRadius: '20px',
              padding: '15px',
              width: '260px',
              position: 'relative',
              boxShadow:
                '0 10px 30px rgba(0,0,0,0.3)'
            }}
          >
            <div
              onClick={() =>
                toggleFavorito(produto.id)
              }
              style={{
                position: 'absolute',
                top: '10px',
                right: '15px',
                fontSize: '24px',
                cursor: 'pointer'
              }}
            >
              {favoritos.includes(produto.id)
                ? '❤️'
                : '🤍'}
            </div>

            <img
              src={produto.imagem}
              alt={produto.nome}
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '15px'
              }}
            />

            <h3>{produto.nome}</h3>

            <p
              style={{
                color: '#00a651',
                fontSize: '26px',
                fontWeight: 'bold'
              }}
            >
              R$ {produto.preco.toFixed(2)}
            </p>

            <button
              onClick={() =>
                adicionarCarrinho(produto)
              }
              style={{
                width: '100%',
                background:
                  'linear-gradient(45deg,#2563eb,#3b82f6)',
                color: 'white',
                border: 'none',
                padding: '12px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              🛒 Adicionar ao Carrinho
            </button>
          </div>
        ))}
      </div>

      {/* Carrinho Lateral */}
      {mostrarCarrinho && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '320px',
            height: '100%',
            background: '#fff',
            color: '#111',
            padding: '20px',
            overflowY: 'auto',
            boxShadow:
              '-5px 0 20px rgba(0,0,0,0.3)'
          }}
        >
          <h2>🛒 Carrinho</h2>

          {carrinho.length === 0 ? (
            <p>Nenhum item.</p>
          ) : (
            carrinho.map((item, index) => (
              <div
                key={index}
                style={{
                  marginBottom: '15px',
                  borderBottom:
                    '1px solid #ddd',
                  paddingBottom: '10px'
                }}
              >
                <strong>{item.nome}</strong>
                <br />
                R$ {item.preco.toFixed(2)}
                <br />
                <button
                  onClick={() =>
                    removerCarrinho(index)
                  }
                  style={{
                    marginTop: '5px',
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Remover
                </button>
              </div>
            ))
          )}

          <h3>
            Total: R$ {total.toFixed(2)}
          </h3>

          <button
            style={{
              width: '100%',
              background: 'green',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '10px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            💳 Finalizar Compra
          </button>
        </div>
      )}

      {/* Rodapé */}
      <footer
        style={{
          textAlign: 'center',
          marginTop: '60px',
          color: '#cbd5e1'
        }}
      >
        © 2026 Desenvolvido por Jonathan L. Almeida
IFES- Instituto Federal do Espirito Santo | TADS
      </footer>
    </div>
  );
}

export default App;