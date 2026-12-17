import { useState } from "react";
import Arbol from "./components/Arbol";
import Boton from "./components/Boton";
import Mensaje from "./components/Mensaje";
import "./App.css";

export default function App() {
  const [visible, setVisible] = useState(true); // ventana abierta
  const [encendido, setEncendido] = useState(false); // luces

  // Al pulsar la X se cierra la aplicación (F5 para volver a abrirla)
  if (!visible) return null;

  return (
    <main className="ventana">
      <div className="barra">
        <span>Navidad</span>
        <button onClick={() => setVisible(false)}>X</button>
      </div>
      <Mensaje visible={encendido} />
      <Arbol encendido={encendido} />
      <Boton onClick={() => setEncendido(!encendido)} />
    </main>
  );
}