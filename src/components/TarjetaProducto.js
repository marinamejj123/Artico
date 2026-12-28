import React from "react";
import BotonWhatsApp from "./BotonWhatsApp";

const TarjetaProducto = ({ producto }) => (
  <article className="flex flex-col overflow-hidden rounded-md border border-linea bg-white">
    <img
      src={`${process.env.PUBLIC_URL}/${producto.imagen}`}
      alt={producto.nombre}
      loading="lazy"
      className="h-52 w-full border-b border-linea object-contain p-4"
    />
    <div className="flex flex-1 flex-col p-5">
      <h3 className="font-titulo text-xl font-semibold leading-tight">{producto.nombre}</h3>
      <p className="mb-4 mt-2 text-apagado">{producto.descripcion}</p>
      <BotonWhatsApp
        origen={producto.nombre}
        mensaje={`Hola, quisiera cotizar: ${producto.nombre}.`}
        className="mt-auto inline-flex min-h-[44px] items-center gap-2 self-start font-semibold text-azul hover:underline"
      >
        Pedir precio
      </BotonWhatsApp>
    </div>
  </article>
);

export default TarjetaProducto;
