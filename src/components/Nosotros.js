import React from "react";
import BotonWhatsApp from "./BotonWhatsApp";

const Nosotros = () => (
  <>
    <section className="contenedor grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-14">
      <div>
        <h1 className="font-titulo text-5xl font-bold">Quiénes somos</h1>
        <div className="mt-5 max-w-[36rem] space-y-4 text-lg text-apagado">
          <p>
            Ártico es una empresa joven y dinámica dedicada al rubro de la refrigeración. Nuestro compromiso es
            ofrecer soluciones innovadoras y eficientes, con productos de alta calidad y un servicio personalizado.
          </p>
          <p>
            Combinamos tecnología de vanguardia con un enfoque sostenible, promoviendo el cuidado del medio
            ambiente en cada uno de nuestros proyectos.
          </p>
        </div>
      </div>
      <img
        src={`${process.env.PUBLIC_URL}/images/almacen-refrigerado.jpg`}
        alt="Trabajadora con casco y chaleco revisando un almacén refrigerado"
        width="600"
        height="337"
        className="w-full rounded-md object-cover"
      />
    </section>

    <section className="bg-hielo">
      <div className="contenedor grid gap-12 py-16 md:grid-cols-2 md:gap-14 md:py-20">
        <div>
          <h2 className="titulo-seccion">Misión</h2>
          <p className="mt-4 text-lg text-apagado">
            Ofrecer soluciones de refrigeración innovadoras y de alta calidad para crear un ambiente óptimo,
            eficiente y sostenible para nuestros clientes, con un servicio ajustado a las necesidades de cada
            proyecto.
          </p>
        </div>
        <div>
          <h2 className="titulo-seccion">Visión</h2>
          <p className="mt-4 text-lg text-apagado">
            Ser reconocidos como la empresa líder en soluciones de refrigeración eficientes, con productos de
            última generación que combinan tecnología avanzada y un compromiso firme con la sostenibilidad.
          </p>
        </div>
      </div>
    </section>

    <section className="contenedor flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
      <h2 className="titulo-seccion">¿Tienes un proyecto de frío?</h2>
      <BotonWhatsApp origen="nosotros" mensaje="Hola, quisiera consultar por un proyecto de refrigeración.">
        Conversemos por WhatsApp
      </BotonWhatsApp>
    </section>
  </>
);

export default Nosotros;
