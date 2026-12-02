import "./ColombiaFiberMap.css";

import colombiaMap from "../../assets/cobertura/mapacolombiaa.webp";

// Coordenadas sobre el viewBox del SVG original (471.66 x 511.06).
// Los nodos están organizados por nivel para conservar jerarquía visual.
const cities = [
  // Backbone nacional
  { id: "cartagena", name: "Cartagena", x: 177, y: 94, level: "primary", label: "left" },
  { id: "barranquilla", name: "Barranquilla", x: 238, y: 78, level: "primary", label: "top" },
  { id: "medellin", name: "Medellín", x: 188, y: 117, level: "primary", label: "left" },
  { id: "bucaramanga", name: "Bucaramanga", x: 256, y: 172, level: "primary", label: "right" },
  { id: "pereira", name: "Pereira", x: 190, y: 315, level: "primary", label: "left" },
  { id: "bogota", name: "Bogotá", x: 222, y: 262, level: "primary", label: "right" },
  { id: "cali", name: "Cali", x: 201, y: 364, level: "primary", label: "left" },
  { id: "cucuta", name: "Cúcuta", x: 292, y: 132, level: "primary", label: "right" },
  { id: "pasto", name: "Pasto", x: 182, y: 433, level: "primary", label: "bottom" },

  // Capitales y nodos regionales
  { id: "santa-marta", name: "Santa Marta", x: 272, y: 69, level: "regional", label: "top-right" },
  { id: "monteria", name: "Montería", x: 151, y: 128, level: "regional", label: "left" },
  { id: "sincelejo", name: "Sincelejo", x: 164, y: 116, level: "regional", label: "left" },
  { id: "valledupar", name: "Valledupar", x: 284, y: 91, level: "regional", label: "right" },
  { id: "riohacha", name: "Riohacha", x: 319, y: 75, level: "regional", label: "right" },
  { id: "manizales", name: "Manizales", x: 180, y: 294, level: "regional", label: "top-left" },
  { id: "armenia", name: "Armenia", x: 192, y: 337, level: "regional", label: "bottom-left" },
  { id: "ibague", name: "Ibagué", x: 211, y: 303, level: "regional", label: "right" },
  { id: "neiva", name: "Neiva", x: 218, y: 347, level: "regional", label: "right" },
  { id: "villavicencio", name: "Villavicencio", x: 255, y: 286, level: "regional", label: "right" },
  { id: "tunja", name: "Tunja", x: 231, y: 220, level: "regional", label: "right" },
  { id: "popayan", name: "Popayán", x: 193, y: 399, level: "regional", label: "left" },
  { id: "florencia", name: "Florencia", x: 260, y: 390, level: "regional", label: "right" },
  { id: "yopal", name: "Yopal", x: 280, y: 220, level: "regional", label: "right" },
  { id: "arauca", name: "Arauca", x: 330, y: 190, level: "regional", label: "right" },
  { id: "quibdo", name: "Quibdó", x: 135, y: 205, level: "regional", label: "left" },
    { id: "quibdo", name: "Quibdó", x: 135, y: 205, level: "regional", label: "left" },

  { id: "mocoa", name: "Mocoa", x: 230, y: 440, level: "regional", label: "right" },
  { id: "leticia", name: "Leticia", x: 302, y: 482, level: "regional", label: "bottom" },

  // Municipios y poblaciones conectadas a los corredores regionales
  { id: "lorica", name: "Lorica", x: 143, y: 151, level: "local", label: "left" },
  { id: "el-banco", name: "El Banco", x: 267, y: 116, level: "local", label: "right" },
  { id: "apartado", name: "Apartadó", x: 132, y: 151, level: "local", label: "left" },
  { id: "rionegro", name: "Rionegro", x: 207, y: 137, level: "local", label: "right" },
  { id: "doradal", name: "Doradal", x: 224, y: 211, level: "local", label: "right" },
  { id: "la-dorada", name: "La Dorada", x: 225, y: 240, level: "local", label: "right" },
  { id: "honda", name: "Honda", x: 207, y: 266, level: "local", label: "left" },
  { id: "chia", name: "Chía", x: 224, y: 245, level: "local", label: "left" },
  { id: "tunja-norte", name: "Duitama", x: 242, y: 200, level: "local", label: "right" },
  { id: "sogamoso", name: "Sogamoso", x: 252, y: 211, level: "local", label: "right" },
  { id: "girardot", name: "Girardot", x: 220, y: 285, level: "local", label: "left" },
  { id: "fusagasuga", name: "Fusagasugá", x: 232, y: 280, level: "local", label: "right" },
  { id: "acacias", name: "Acacías", x: 263, y: 296, level: "local", label: "right" },
  { id: "puerto-lopez", name: "Puerto López", x: 283, y: 306, level: "local", label: "right" },
  { id: "granada", name: "Granada", x: 250, y: 322, level: "local", label: "left" },
  { id: "san-jose", name: "San José del Guaviare", x: 290, y: 350, level: "local", label: "right" },
  { id: "cartago", name: "Cartago", x: 178, y: 330, level: "local", label: "left" },
  { id: "buga", name: "Buga", x: 190, y: 347, level: "local", label: "left" },
  { id: "tulua", name: "Tuluá", x: 193, y: 356, level: "local", label: "right" },
  { id: "buenaventura", name: "Buenaventura", x: 145, y: 320, level: "local", label: "left" },
  { id: "tumaco", name: "Tumaco", x: 160, y: 455, level: "local", label: "left" },
  { id: "ipiales", name: "Ipiales", x: 170, y: 451, level: "local", label: "left" },
  { id: "puerto-asis", name: "Puerto Asís", x: 218, y: 453, level: "local", label: "left" },
  { id: "garzon", name: "Garzón", x: 238, y: 375, level: "local", label: "right" },
  { id: "pitalito", name: "Pitalito", x: 215, y: 416, level: "local", label: "left" },
  { id: "pitalito", name: "Pitalito", x: 315, y: 416, level: "local", label: "left" },
  { id: "pitalito", name: "Pitalito", x: 415, y: 416, level: "local", label: "left" },
  { id: "pitalito", name: "Pitalito", x: 215, y: 416, level: "local", label: "left" },

];

// Conexiones jerárquicas: backbone nacional, corredores regionales y última milla.
const routes = [
  // Backbone principal
  ["cartagena", "barranquilla", -8, "trunk"], ["barranquilla", "medellin", 18, "trunk"],
  ["barranquilla", "bucaramanga", 14, "trunk"], ["bucaramanga", "cucuta", -6, "trunk"],
  ["bucaramanga", "bogota", -10, "trunk"], ["medellin", "bogota", 9, "trunk"],
  ["medellin", "pereira", -8, "trunk"], ["pereira", "cali", -7, "trunk"],
  ["cali", "pasto", -5, "trunk"],
  ["bogota", "villavicencio", 7, "trunk"], ["bogota", "ibague", -8, "trunk"],

  // Corredores regionales
  ["cartagena", "monteria", -8, "regional"], ["monteria", "medellin", -10, "regional"],
  ["cartagena", "sincelejo", 4, "regional"], ["barranquilla", "santa-marta", -7, "regional"],
  ["santa-marta", "valledupar", 6, "regional"], ["valledupar", "riohacha", -4, "regional"],
  ["barranquilla", "el-banco", 8, "regional"], ["medellin", "rionegro", -6, "regional"],
  ["medellin", "manizales", -8, "regional"], ["manizales", "pereira", -4, "regional"],
  ["pereira", "armenia", 4, "regional"], ["armenia", "cali", -7, "regional"],
  ["bogota", "tunja", -8, "regional"], ["tunja", "bucaramanga", 10, "regional"],
  ["bogota", "neiva", 8, "regional"], ["neiva", "cali", -8, "regional"],
  ["cali", "popayan", 4, "regional"], ["popayan", "mocoa", -6, "regional"],
  ["popayan", "pasto", -4, "regional"], ["bogota", "yopal", 10, "regional"],
  ["yopal", "arauca", -6, "regional"], ["villavicencio", "florencia", 12, "regional"],
  ["florencia", "leticia", -18, "regional"], ["mocoa", "leticia", 12, "regional"],
  ["medellin", "quibdo", 7, "regional"], ["cali", "buenaventura", -8, "regional"],

  // Ramificaciones municipales y de distribución local
  ["monteria", "lorica", -5, "local"], ["monteria", "sincelejo", 5, "local"],
  ["sincelejo", "cartagena", -4, "local"], ["santa-marta", "el-banco", 8, "local"],
  ["medellin", "apartado", 12, "local"], ["medellin", "doradal", -7, "local"],
  ["doradal", "la-dorada", -3, "local"], ["rionegro", "bucaramanga", -10, "local"],
  ["tunja", "tunja-norte", 3, "local"], ["tunja-norte", "sogamoso", -3, "local"],
  ["bogota", "chia", -4, "local"], ["bogota", "fusagasuga", 7, "local"],
  ["ibague", "girardot", -4, "local"], ["ibague", "honda", 8, "local"],
  ["honda", "la-dorada", -5, "local"], ["villavicencio", "acacias", -3, "local"],
  ["villavicencio", "puerto-lopez", 4, "local"], ["puerto-lopez", "granada", -5, "local"],
  ["granada", "san-jose", 7, "local"], ["pereira", "cartago", -4, "local"],
  ["pereira", "buga", 5, "local"], ["buga", "tulua", -3, "local"],
  ["cali", "buenaventura", -7, "local"], ["cali", "tumaco", 14, "local"],
  ["pasto", "ipiales", -4, "local"], ["pasto", "tumaco", 5, "local"],
  ["neiva", "garzon", -4, "local"], ["garzon", "pitalito", 3, "local"],
  ["mocoa", "puerto-asis", -5, "local"], ["pasto", "mocoa", 8, "local"],
];

const cityById = Object.fromEntries(cities.map((city) => [city.id, city]));

// Todos los nodos permanecen visibles; solo se rotulan los puntos más útiles
// para conservar la densidad de la red sin convertirla en ruido visual.
const visibleLabelIds = new Set([
  "cartagena", "barranquilla", "medellin", "bucaramanga", "pereira", "bogota", "cali", "cucuta", "pasto",
  "santa-marta", "monteria", "valledupar", "riohacha", "manizales", "armenia", "ibague", "neiva",
  "villavicencio", "tunja", "popayan", "florencia", "yopal", "arauca", "quibdo", "mocoa", "leticia",
  "rionegro", "doradal", "la-dorada", "tunja-norte", "acacias", "puerto-lopez", "cartago", "buenaventura",
  "ipiales", "puerto-asis",
]);

function routePath([fromId, toId, bend]) {
  const start = cityById[fromId];
  const end = cityById[toId];
  const midX = (start.x + end.x) / 2;
  const midY = (start.y + end.y) / 2;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const distance = Math.sqrt(dx * dx + dy * dy) || 1;
  const controlX = midX - (dy / distance) * bend;
  const controlY = midY + (dx / distance) * bend;

  return `M ${start.x} ${start.y} Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${end.x} ${end.y}`;
}

function ColombiaFiberMap() {
  return (
    <section className="fiber-map" aria-labelledby="fiber-map-title">
      <div className="fiber-map__glow fiber-map__glow--one" aria-hidden="true" />
      <div className="fiber-map__glow fiber-map__glow--two" aria-hidden="true" />

      <div className="fiber-map__content">
        <div className="fiber-map__copy">
          <h2 id="fiber-map-title">
            Una red de fibra que{" "}
            <span className="fiber-map__title-accent">
              <span className="fiber-map__title-highlight">conecta</span>{" "}
              <span className="fiber-map__country-name">
                <span className="fiber-map__country-part fiber-map__country-part--yellow">
                  Col
                </span>
                <span className="fiber-map__country-part fiber-map__country-part--blue">
                  omb
                </span>
                <span className="fiber-map__country-part fiber-map__country-part--red">
                  ia
                </span>
              </span>
            </span>
          </h2>
          <p>
            Conectamos ciudades, regiones y comunidades con una red diseñada
            para moverse rápido, mantenerse estable y crecer contigo.
          </p>

          <div className="fiber-map__legend" aria-label="Leyenda del mapa">
            <span className="fiber-map__legend-item">
              <i className="fiber-map__legend-line fiber-map__legend-line--trunk" aria-hidden="true" />
              Red troncal
            </span>
            <span className="fiber-map__legend-item">
              <i className="fiber-map__legend-line fiber-map__legend-line--secondary" aria-hidden="true" />
              Conexión regional
            </span>
            <span className="fiber-map__legend-item">
              <i className="fiber-map__legend-node" aria-hidden="true" />
              Nodo principal
            </span>
          </div>
        </div>

        <div className="fiber-map__visual" aria-label="Mapa de la red de fibra óptica en Colombia">
          <div className="fiber-map__grid" aria-hidden="true" />
          <div className="fiber-map__country">
            <img src={colombiaMap} alt="" className="fiber-map__base" />

            <svg className="fiber-map__routes" viewBox="0 0 471.66 511.06" role="img" aria-label="Rutas de fibra óptica entre ciudades y municipios de Colombia">
              <defs>
                <linearGradient id="fiber-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d8fbff" />
                  <stop offset="42%" stopColor="#5ddcff" />
                  <stop offset="100%" stopColor="#8b7bff" />
                </linearGradient>
                <filter id="fiber-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g className="fiber-map__route-glow" filter="url(#fiber-glow)">
                {routes.map((route, index) => (
                  <path className={`route-${route[3]}`} key={`glow-${index}`} d={routePath(route)} />
                ))}
              </g>
              <g className="fiber-map__route-line">
                {routes.map((route, index) => (
                  <path className={`route-${route[3]}`} key={index} d={routePath(route)} />
                ))}
              </g>
            </svg>

            {cities.map((city) => (
              <div
                className={`fiber-map__hub fiber-map__hub--${city.level} hub-label--${city.label}`}
                key={city.id}
                style={{ left: `${(city.x / 471.66) * 100}%`, top: `${(city.y / 511.06) * 100}%` }}
              >
                <span className="fiber-map__hub-core" aria-hidden="true" />
                <span
                  className={`fiber-map__hub-label ${visibleLabelIds.has(city.id) ? "" : "is-hidden"}`}
                  aria-hidden={!visibleLabelIds.has(city.id)}
                >
                  {city.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ColombiaFiberMap;
