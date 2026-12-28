import React, { useState } from "react";
import TarjetaProducto from "./TarjetaProducto";
import { CATEGORIAS, PRODUCTOS } from "../data/productos";

const TODOS = "Todos";

const Projects = () => {
  const [filtro, setFiltro] = useState(TODOS);
  const visibles = PRODUCTOS.filter((p) => filtro === TODOS || p.categoria === filtro);

  return (
    <section className="contenedor py-12 md:py-16">
      <h1 className="font-titulo text-5xl font-bold">Productos</h1>
      <p className="mt-3 max-w-[38rem] text-lg text-apagado">
        ¿No encuentras lo que buscas? Escríbenos y te orientamos.
      </p>

      <div role="group" aria-label="Filtrar por categoría" className="mb-8 mt-8 flex flex-wrap gap-2">
        {[TODOS, ...CATEGORIAS].map((categoria) => (
          <button
            key={categoria}
            type="button"
            aria-pressed={filtro === categoria}
            onClick={() => setFiltro(categoria)}
            className={`min-h-[44px] rounded border px-4 text-left font-medium ${
              filtro === categoria
                ? "border-azul bg-azul text-white"
                : "border-linea bg-white text-tinta hover:border-azul hover:text-azul"
            }`}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibles.map((p) => (
          <TarjetaProducto key={p.nombre} producto={p} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
