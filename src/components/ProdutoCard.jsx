import Botao from './Botao'
import Selo from './Selo'

export default function ProdutoCard({ nome, preco, promocao }) {
  return (
    <div className="card">
      {promocao && <Selo texto="OFERTA" />}
      <h3>{nome}</h3>
      <p className="preco">R$ {preco}</p>
      <Botao texto="Comprar" />
    </div>
  )
}