import React, { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { enlaceWhatsApp } from "../data/empresa";
import { PRODUCTOS } from "../data/productos";
import { registrarEvento } from "../analytics";

const VACIO = { nombre: "", empresa: "", ciudad: "", producto: "", detalle: "" };

const Cotizacion = () => {
  const [datos, setDatos] = useState(VACIO);
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();
    const mensaje = [
      `Hola, soy ${datos.nombre}${datos.empresa && ` de ${datos.empresa}`}.`,
      `Escribo desde ${datos.ciudad}.`,
      datos.producto && `Me interesa: ${datos.producto}.`,
      datos.detalle,
    ]
      .filter(Boolean)
      .join("\n");
    registrarEvento("solicitud_cotizacion", { producto: datos.producto || "Sin especificar" });
    window.open(enlaceWhatsApp(mensaje), "_blank", "noopener");
  };

  return (
    <form onSubmit={enviar} className="grid gap-5 rounded-md bg-white p-6 text-tinta sm:grid-cols-2 sm:p-8">
      <label className="campo">
        Nombre
        <input name="nombre" autoComplete="name" required value={datos.nombre} onChange={cambiar} />
      </label>
      <label className="campo">
        Empresa (opcional)
        <input name="empresa" autoComplete="organization" value={datos.empresa} onChange={cambiar} />
      </label>
      <label className="campo">
        Ciudad
        <input name="ciudad" autoComplete="address-level2" required value={datos.ciudad} onChange={cambiar} />
      </label>
      <label className="campo">
        Producto
        <select name="producto" value={datos.producto} onChange={cambiar}>
          <option value="">Aún no estoy seguro</option>
          {PRODUCTOS.map(({ nombre }) => (
            <option key={nombre}>{nombre}</option>
          ))}
        </select>
      </label>
      <label className="campo sm:col-span-2">
        ¿Qué necesitas?
        <textarea
          name="detalle"
          rows="3"
          placeholder="Medidas, cantidad o uso que le darás"
          value={datos.detalle}
          onChange={cambiar}
        />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="boton-principal w-full sm:w-auto">
          <FaWhatsapp aria-hidden="true" className="text-lg" />
          Enviar por WhatsApp
        </button>
        <p className="mt-3 text-sm text-apagado">
          Se abrirá WhatsApp con tu mensaje listo para enviar.
        </p>
      </div>
    </form>
  );
};

export default Cotizacion;
