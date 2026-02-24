import { listaProdutos } from "./Dados/dados.js";
import "./CSS/gestao.css";

function GestaoProdutos() {
  const verificarDisponibilidade = (quantidade) => {
    return quantidade > 0 ? "Disponível" : "Indisponível";
  };

  return (
    <div className="container-produtos">
      <h2>Gestão de Produtos</h2>

      {listaProdutos.map((produto) => {
        const status = verificarDisponibilidade(produto.estoque);

        return (
          <div className="produto-card" key={produto.id}>
            <p className="produto-nome">
              <strong>{produto.nome}</strong>
            </p>
            <p>Categoria: {produto.categoria}</p>
            <p>Estoque: {produto.estoque}</p>
            <p>
              Status:{" "}
              <span
                className={
                  status === "Disponível"
                    ? "status-disponivel"
                    : "status-indisponivel"
                }
              >
                {status}
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
}

export default GestaoProdutos;
