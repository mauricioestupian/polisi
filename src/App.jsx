import { useState } from "react";
import "./App.css";
import Componente from "./components/Componente";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Componente />
      <p>Polisi App</p>
      <p>Buenas tardes</p>
      <Componente />
      <Componente />
      <Componente />
    </div>
  );
}

export default App;
