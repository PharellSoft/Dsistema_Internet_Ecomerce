import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50">
        {/* El Navbar arriba de todo */}
        <Navbar />

        <Routes>
          {/* 1. Ruta de Inicio de Sesión */}
          <Route path="/login" element={<Login />} />

          {/* 2. Ruta del Catálogo (lo que tenías antes) */}
          <Route
            path="/catalogo"
            element={
              <main className="max-w-7xl mx-auto p-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-6">
                  Catálogo de Computadoras
                </h2>
                {/* Aquí agregaremos las tarjetas de productos después */}
              </main>
            }
          />

          {/* 3. Redirección automática: Si alguien entra a la ruta vacía, lo manda al login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
