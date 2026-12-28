module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Barlow", "Helvetica", "Arial", "sans-serif"],
        titulo: ['"Barlow Semi Condensed"', "Barlow", "Helvetica", "Arial", "sans-serif"],
      },
      colors: {
        tinta: "#12232d",
        apagado: "#4a5c67",
        azul: { DEFAULT: "#0b5394", oscuro: "#083e70" },
        hielo: "#e9f1f5",
        linea: "#d3dde3",
      },
    },
  },
  plugins: [],
};
