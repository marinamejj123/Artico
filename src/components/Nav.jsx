import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import BotonWhatsApp from "./BotonWhatsApp";

const ENLACES = [
  { nombre: "Inicio", ruta: "/" },
  { nombre: "Productos", ruta: "/Projects" },
  { nombre: "Nosotros", ruta: "/Aboutme" },
];

const Nav = () => {
  const [abierto, setAbierto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setAbierto(false), [pathname]);

  const enlaces = ENLACES.map(({ nombre, ruta }) => (
    <NavLink
      key={ruta}
      to={ruta}
      end
      className={({ isActive }) =>
        `block py-3 font-medium md:py-1 md:border-b-2 ${
          isActive ? "text-azul md:border-azul" : "text-tinta md:border-transparent hover:text-azul"
        }`
      }
    >
      {nombre}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-linea bg-white">
      <div className="contenedor flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Artico, ir al inicio">
          <img src={`${process.env.PUBLIC_URL}/images/logo-artico.png`} alt="" width="52" height="52" />
          <span className="font-titulo text-2xl font-bold leading-none tracking-wide">ARTICO</span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {enlaces}
          <BotonWhatsApp origen="menu">Cotizar</BotonWhatsApp>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded text-xl md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {abierto && (
        <nav id="menu-movil" aria-label="Principal" className="contenedor border-t border-linea pb-5 pt-2 md:hidden">
          {enlaces}
          <BotonWhatsApp origen="menu" className="boton-principal mt-3 w-full">
            Cotizar por WhatsApp
          </BotonWhatsApp>
        </nav>
      )}
    </header>
  );
};

export default Nav;
