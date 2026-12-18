// 1 = bloque con luz, 0 = bloque sin luz
const arbol = [
  [1],                // punta
  [1, 0],             // rama 1
  [0, 1, 0],          // rama 2
  [0, 1, 0, 1],       // rama 3
  [0, 1, 0, 1, 0],    // rama 4
  [1, 0, 1, 0, 1, 0], // rama 5
];

const tronco = [[0, 0], [0, 0], [0, 0], [0, 0]];
const base = [[0, 0, 0, 0], [0, 0, 0, 0]];

export default function Arbol({ encendido }) {
  const pintar = (filas, clase) =>
    filas.map((fila, i) => (
      <div key={clase + i} className="fila">
        {fila.map((luz, j) => (
          <div key={j} className={`bloque ${clase}`}>
            {luz === 1 && <span className={encendido ? "luz encendida" : "luz"} />}
          </div>
        ))}
      </div>
    ));

  return (
    <div className="panel-arbol">
      {pintar(arbol, "hoja")}
      {pintar(tronco, "tronco")}
      {pintar(base, "base")}
    </div>
  );
}