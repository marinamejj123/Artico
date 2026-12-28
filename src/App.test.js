import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import { PRODUCTOS } from "./data/productos";

beforeEach(() => {
  window.scrollTo = jest.fn();
  window.open = jest.fn();
  window.history.pushState({}, "", "/");
});

test("la cotización abre WhatsApp con los datos del cliente", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Nombre"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Ciudad"), { target: { value: "Oruro" } });
  fireEvent.click(screen.getByRole("button", { name: "Enviar por WhatsApp" }));

  const enlace = decodeURIComponent(window.open.mock.calls[0][0]);
  expect(enlace).toContain("wa.me/59171093843");
  expect(enlace).toContain("Hola, soy Ana.\nEscribo desde Oruro.");
});

test("el filtro muestra solo los productos de la categoría", () => {
  window.history.pushState({}, "", "/Projects");
  render(<App />);
  expect(screen.getAllByRole("article")).toHaveLength(PRODUCTOS.length);
  fireEvent.click(screen.getByRole("button", { name: "Equipos" }));
  expect(screen.getAllByRole("article")).toHaveLength(2);
});

test("las direcciones antiguas siguen funcionando", () => {
  window.history.pushState({}, "", "/Resume2");
  render(<App />);
  expect(screen.getByRole("heading", { name: "Quiénes somos" })).toBeInTheDocument();
});
