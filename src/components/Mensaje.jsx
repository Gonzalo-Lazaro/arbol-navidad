export default function Mensaje({ visible }) {
  return (
    <p className="mensaje" style={{ visibility: visible ? "visible" : "hidden" }}>
      Feliz Navidad 2026
    </p>
  );
}