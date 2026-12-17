// Las 5 ramas del árbol. V = hoja, L = luz, T = tronco, . = vacío
const arbol = [
  // Rama 1
  [
    ".......L.......",
    "......VVV......",
    ".....VVVVV.....",
  ],
  // Rama 2
  [
    "......VLV......",
    ".....VVVVV.....",
    "....LVVVVVL....",
  ],
  // Rama 3
  [
    ".....VVVVV.....",
    "....VVLVVVV....",
    "...LVVVVVVVL...",
  ],
  // Rama 4
  [
    "....VVVVVVV....",
    "...VVVVVLVVV...",
    "..LVVVVVVVVVL..",
  ],
  // Rama 5 y tronco
  [
    "...VVVLVVVVV...",
    "..VVVVVVVVLVV..",
    ".LVVVVVVVVVVVL.",
    "......TTT......",
  ],
];

export default function Arbol({ encendido }) {
  const colores = {
    V: "#146b2e",
    L: encendido ? "#ffff00" : "#00ff00",
    T: "#7a4a21",
  };

  return (
    <div className="panel-arbol">
      {arbol.map((rama, i) => (
        <div key={i} className="rama">
          {rama.join("").split("").map((letra, j) => (
            <div key={j} style={{ backgroundColor: colores[letra] }} />
          ))}
        </div>
      ))}
    </div>
  );
}