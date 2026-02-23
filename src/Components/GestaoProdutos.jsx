import { listaProdutos } from "./Dados/dados.js";

function GestaoProdutos() {
  const verificarDisponibilidade = (quantidade) => {
    return quantidade > 0 ? "Disponível" : "Indisponível";
  };

  return (
    <div>
      <h2>Gestão de Produtos</h2>

      {listaProdutos.map((produto) => (
        <div key={produto.id}>
          <p><strong>{produto.nome}</strong></p>
          <p>Categoria: {produto.categoria}</p>
          <p>Estoque: {produto.estoque}</p>
          <p>Status: {verificarDisponibilidade(produto.estoque)}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default GestaoProdutos;