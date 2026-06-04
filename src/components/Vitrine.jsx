import ProdutoCard from './ProdutoCard'

export default function Vitrine() {
  const produtos = [
    { nome: 'Notebook Gamer', preco: '4.999,90', promocao: true },
    { nome: 'Smartphone 5G', preco: '2.299,90', promocao: false },
    { nome: 'Monitor 27"', preco: '1.199,90', promocao: true },
    { nome: 'Teclado RGB', preco: '399,90', promocao: false }
  ]

  return (
    <main className="vitrine">
      <h2>Produtos em Destaque</h2>
      <div className="grid">
        {produtos.map((produto, index) => (
          <ProdutoCard key={index} {...produto} />
        ))}
      </div>
    </main>
  )
}