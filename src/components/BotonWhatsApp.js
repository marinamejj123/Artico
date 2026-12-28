import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { enlaceWhatsApp } from "../data/empresa";
import { registrarEvento } from "../analytics";

const BotonWhatsApp = ({
  mensaje = "Hola, quisiera una cotización.",
  origen,
  className = "boton-principal",
  children,
}) => (
  <a
    href={enlaceWhatsApp(mensaje)}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
    onClick={() => registrarEvento("clic_whatsapp", { origen })}
  >
    <FaWhatsapp aria-hidden="true" className="shrink-0 text-lg" />
    {children}
  </a>
);

export default BotonWhatsApp;
