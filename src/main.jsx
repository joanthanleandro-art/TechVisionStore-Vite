import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import App from "./App.jsx";
import ProdutoDetalhe from "./pages/ProdutoDetalhe.jsx";
import Login from "./pages/Login.jsx";
import MinhaConta from "./pages/MinhaConta.jsx";
import RotaProtegida from "./components/RotaProtegida.jsx";
import NotFound from "./pages/NotFound.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/produto/:id" element={<ProdutoDetalhe />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/minha-conta"
            element={
              <RotaProtegida>
                <MinhaConta />
              </RotaProtegida>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);