import "./CSS/combustivel.css";

function MonitorCombustivel() {

  function verificarTanque() {
    var nivel = document.getElementById("input-litros").value;
    var painel = document.getElementById("visor");

    if (nivel < 20) {
      painel.innerText = "🔴 Alerta: Abasteça agora!";
    } else if (nivel < 50) {
      painel.innerText = "🟡 Atenção: Nível médio.";
    } else {
      painel.innerText = "🟢 Tanque cheio. Boa viagem!";
    }
  }

  return (
    <div className="monitor-wrapper">
      <div className="monitor-container">
        <h3>Logística TRANSPORTADORA - Nível de Combustível</h3>

        <input
          id="input-litros"
          type="number"
          placeholder="Litros no tanque"
        />

        <button onClick={verificarTanque}>
          Verificar
        </button>

        <div id="visor">----</div>
      </div>
    </div>
  );
}

export default MonitorCombustivel;