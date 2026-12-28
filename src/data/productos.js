export const CATEGORIAS = [
  "Paneles, cortinas y aislamiento",
  "Equipos",
  "Componentes y repuestos",
];

const [AISLAMIENTO, EQUIPOS, COMPONENTES] = CATEGORIAS;

export const PRODUCTOS = [
  {
    nombre: "Paneles de poliuretano",
    descripcion: "Paneles aislantes para armar paredes y techos de cámaras frigoríficas.",
    imagen: "/images/pic07.jpg",
    categoria: AISLAMIENTO,
    destacado: true,
  },
  {
    nombre: "Cortina de PVC para media temperatura",
    descripcion: "Rollo de lámina transparente para reducir la pérdida de frío en las puertas.",
    imagen: "/images/pic02.jpg",
    categoria: AISLAMIENTO,
    destacado: true,
  },
  {
    nombre: "Cortina de PVC anti insectos",
    descripcion: "Lámina de color ámbar para accesos donde se quiere evitar el ingreso de insectos.",
    imagen: "/images/pic03.jpg",
    categoria: AISLAMIENTO,
  },
  {
    nombre: "Riel para cortina de PVC",
    descripcion: "Soporte para colgar las láminas de la cortina en el marco de la puerta.",
    imagen: "/images/pic09.jpg",
    categoria: AISLAMIENTO,
  },
  {
    nombre: "Aislamiento de neopreno",
    descripcion: "Tubos y planchas para aislar tuberías de refrigeración.",
    imagen: "/images/pic01.jpg",
    categoria: AISLAMIENTO,
  },
  {
    nombre: "Unidad de refrigeración",
    descripcion: "Equipo de frío para cámaras frigoríficas.",
    imagen: "/images/pic10.jpg",
    categoria: EQUIPOS,
    destacado: true,
  },
  {
    nombre: "Ventiladores Weiguang",
    descripcion: "Ventiladores axiales para equipos de refrigeración.",
    imagen: "/images/pic12.jpg",
    categoria: EQUIPOS,
  },
  {
    nombre: "Gas refrigerante R134a",
    descripcion: "Refrigerante en garrafa para carga y mantenimiento de equipos.",
    imagen: "/images/gas-r134a.jpg",
    categoria: COMPONENTES,
    destacado: true,
  },
  {
    nombre: "Presostato Danfoss",
    descripcion: "Control de presión para sistemas de refrigeración.",
    imagen: "/images/pic08.jpg",
    categoria: COMPONENTES,
  },
  {
    nombre: "Filtro secador",
    descripcion: "Retiene humedad e impurezas del circuito de refrigeración.",
    imagen: "/images/pic06.jpg",
    categoria: COMPONENTES,
  },
  {
    nombre: "Elemento filtrante de succión HS-F48",
    descripcion: "Repuesto plisado para filtros de la línea de succión.",
    imagen: "/images/pic04.jpg",
    categoria: COMPONENTES,
  },
  {
    nombre: "Núcleo de filtro secador HS-D48",
    descripcion: "Repuesto que retiene humedad y ácidos del refrigerante.",
    imagen: "/images/pic05.jpg",
    categoria: COMPONENTES,
  },
  {
    nombre: "Válvula de bola",
    descripcion: "Abre o cierra el paso de refrigerante en la tubería.",
    imagen: "/images/pic11.jpg",
    categoria: COMPONENTES,
  },
  {
    nombre: "Visor de líquido",
    descripcion: "Permite ver el estado del refrigerante dentro de la línea.",
    imagen: "/images/visor-liquido.jpg",
    categoria: COMPONENTES,
  },
];
