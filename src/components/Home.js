import React from "react";
import { Link } from "react-router-dom";
import BotonWhatsApp from "./BotonWhatsApp";
import Cotizacion from "./Cotizacion";
import TarjetaProducto from "./TarjetaProducto";
import { PRODUCTOS } from "../data/productos";
import { EMPRESA } from "../data/empresa";

const PASOS = [
  ["Cuéntanos qué necesitas", "Escríbenos por WhatsApp o llámanos con las medidas, la cantidad o el uso."],
  ["Recibe tu cotización", "Te enviamos el detalle de precios y opciones, de forma clara."],
  ["Te lo llevamos", "Hacemos entregas en Santa Cruz y en el resto del país."],
];

const RAZONES = [
  ["Soluciones a medida", "Escuchamos las necesidades de cada cliente para proponer lo que su operación requiere."],
  ["Acompañamiento completo", "Te ayudamos desde la planificación hasta la implementación y el mantenimiento."],
  ["Respuesta rápida", "Resolvemos los problemas con rapidez para reducir el tiempo de inactividad."],
];

const Home = () => (
  <>
    <section className="bg-hielo">
      <div className="contenedor grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div>
          <h1 className="font-titulo text-[2.6rem] font-bold leading-[1.05] sm:text-6xl">
            Todo para armar y mantener tu cámara frigorífica
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg text-apagado">
            Paneles, cortinas de PVC, equipos de frío y repuestos. Cotizamos y entregamos en toda Bolivia.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BotonWhatsApp origen="portada">Cotizar por WhatsApp</BotonWhatsApp>
            <Link to="/Projects" className="boton-secundario">
              Ver productos
            </Link>
          </div>
        </div>
        <img
          src={`${process.env.PUBLIC_URL}/images/camara-instalada.jpg`}
          alt="Cámara frigorífica de paneles blancos con dos equipos de frío montados en la pared"
          width="750"
          height="500"
          className="w-full rounded-md object-cover"
        />
      </div>
    </section>

    <section className="contenedor py-16 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="titulo-seccion">Productos principales</h2>
        <Link to="/Projects" className="font-semibold text-azul hover:underline">
          Ver los {PRODUCTOS.length} productos
        </Link>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTOS.filter((p) => p.destacado).map((p) => (
          <TarjetaProducto key={p.nombre} producto={p} />
        ))}
      </div>
    </section>

    <section className="border-y border-linea">
      <div className="contenedor grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="titulo-seccion">Más que frío</h2>
          <p className="mt-4 max-w-[30rem] text-lg text-apagado">
            Somos una empresa boliviana dedicada a la refrigeración. Buscamos relaciones de largo plazo,
            basadas en la confianza.
          </p>
          <Link to="/Aboutme" className="mt-5 inline-block font-semibold text-azul hover:underline">
            Conoce a Artico
          </Link>
        </div>
        <dl className="divide-y divide-linea">
          {RAZONES.map(([titulo, texto]) => (
            <div key={titulo} className="grid gap-1 py-5 first:pt-0 last:pb-0 sm:grid-cols-[14rem_1fr] sm:gap-6">
              <dt className="font-titulo text-xl font-semibold">{titulo}</dt>
              <dd className="text-apagado">{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section id="cotizar" className="scroll-mt-[72px] bg-azul text-white">
      <div className="contenedor grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="titulo-seccion">Pide tu cotización</h2>
          <ol className="mt-8 space-y-6">
            {PASOS.map(([titulo, texto], i) => (
              <li key={titulo} className="flex gap-4">
                <span className="w-6 shrink-0 font-titulo text-2xl font-bold leading-7">{i + 1}</span>
                <div>
                  <h3 className="font-titulo text-xl font-semibold leading-7">{titulo}</h3>
                  <p className="mt-1 text-blue-100">{texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-blue-100">Atención: {EMPRESA.horario.toLowerCase()}.</p>
        </div>
        <Cotizacion />
      </div>
    </section>
  </>
);

export default Home;
