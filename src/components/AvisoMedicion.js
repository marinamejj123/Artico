import React, { useEffect, useState } from "react";
import { guardarDecision, iniciarMedicion, leerDecision, medicionDisponible } from "../analytics";

const AvisoMedicion = () => {
  const [decision, setDecision] = useState(leerDecision);

  useEffect(() => {
    if (decision === "si") iniciarMedicion();
  }, [decision]);

  if (!medicionDisponible || decision) return null;

  const decidir = (valor) => {
    guardarDecision(valor);
    setDecision(valor);
  };

  return (
    <section
      aria-label="Aviso de medición de visitas"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-linea bg-white shadow-[0_-4px_16px_rgba(18,35,45,0.08)]"
    >
      <div className="contenedor flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[46rem]">
          Usamos cookies de Google Analytics para saber cuántas personas visitan el sitio y qué páginas ven.
          ¿Nos permites contar tu visita?
        </p>
        <div className="flex gap-3">
          <button type="button" className="boton-secundario" onClick={() => decidir("no")}>
            No, gracias
          </button>
          <button type="button" className="boton-principal" onClick={() => decidir("si")}>
            Aceptar
          </button>
        </div>
      </div>
    </section>
  );
};

export default AvisoMedicion;
