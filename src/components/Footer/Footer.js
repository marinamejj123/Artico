import React from "react";
import { EMPRESA } from "../../data/empresa";
import { registrarEvento } from "../../analytics";

const Footer = () => {
  const redes = Object.entries(EMPRESA.redes).filter(([, enlace]) => enlace);

  return (
    <footer className="bg-tinta text-slate-300">
      <div className="contenedor grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-titulo text-2xl font-bold text-white">{EMPRESA.nombre}</p>
          <p className="mt-2">{EMPRESA.ciudad}</p>
        </div>
        <div>
          <h2 className="font-semibold text-white">Teléfonos</h2>
          {EMPRESA.telefonos.map(({ etiqueta, visible, enlace }) => (
            <a
              key={enlace}
              href={`tel:${enlace}`}
              className="block py-1.5 hover:text-white hover:underline"
              onClick={() => registrarEvento("clic_telefono", { origen: etiqueta })}
            >
              {etiqueta}: {visible}
            </a>
          ))}
        </div>
        <div>
          <h2 className="font-semibold text-white">Correo</h2>
          <a
            href={`mailto:${EMPRESA.correo}`}
            className="block py-1.5 hover:text-white hover:underline"
            onClick={() => registrarEvento("clic_correo")}
          >
            {EMPRESA.correo}
          </a>
          {redes.map(([nombre, enlace]) => (
            <a
              key={nombre}
              href={enlace}
              target="_blank"
              rel="noopener noreferrer"
              className="block py-1.5 hover:text-white hover:underline"
            >
              {nombre}
            </a>
          ))}
        </div>
        <div>
          <h2 className="font-semibold text-white">Horario</h2>
          <p className="py-1.5">{EMPRESA.horario}</p>
        </div>
      </div>
      <div className="contenedor pb-6">
        <p className="border-t border-slate-600 pt-5 text-sm">
          © {new Date().getFullYear()} {EMPRESA.nombre}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
