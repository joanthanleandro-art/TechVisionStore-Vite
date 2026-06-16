import Cabecalho from "./Cabecalho";
import Rodape from "./Rodape";

function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "30px",
        background:
          "radial-gradient(circle at top left, #2563eb 0%, #0f172a 35%, #020617 100%)",
        color: "white",
      }}
    >
      <Cabecalho />
      {children}
      <Rodape />
    </div>
  );
}

export default Layout;