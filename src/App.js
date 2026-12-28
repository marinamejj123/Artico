import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Nosotros from "./components/Nosotros";
import Footer from "./components/Footer/Footer";
import AvisoMedicion from "./components/AvisoMedicion";

const TITULOS = {
  "/": "Artico | Equipos y materiales de refrigeración en Bolivia",
  "/Projects": "Productos | Artico",
  "/Aboutme": "Nosotros | Artico",
};

const AlCambiarDePagina = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITULOS[pathname] || "Artico";
    const destino = hash && document.getElementById(hash.slice(1));
    if (destino) destino.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

const App = () => (
  <BrowserRouter basename={process.env.PUBLIC_URL}>
    <AlCambiarDePagina />
    <Nav />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Aboutme" element={<Nosotros />} />
        {/* Direcciones anteriores: se mantienen para no romper enlaces */}
        <Route path="/Resume2" element={<Navigate to="/Aboutme" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
    <Footer />
    <AvisoMedicion />
  </BrowserRouter>
);

export default App;
