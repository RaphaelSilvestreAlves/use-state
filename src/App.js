import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  //const [estado, funçãoAtualizaEstado] = useState("");
  const [nome, setNome] = useState("Rapha");

  function alterarNome() {
    setNome("Raphael Silvestre Alves");
    console.log(nome);
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>{nome}</h1>
        <button onClick={alterarNome}>Mudar para nome completo</button>
      </header>
    </div>
  );
}

export default App;
