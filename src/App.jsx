import APIexec1 from "./Components/APIexec1";
import APIexecRaposa from "./Components/APIexecRaposa";
import Consultaendereco from "./Components/Consultaendereco";
import MonitorCombustivel from "./Components/MonitorCombustivel";
import GestaoProdutos from "./Components/GestaoProdutos";

function App() {
  return (
    <div>
      <APIexec1 />
      <APIexecRaposa />
      <Consultaendereco />
      <MonitorCombustivel />
      <GestaoProdutos />
    </div>
  );
}

export default App;