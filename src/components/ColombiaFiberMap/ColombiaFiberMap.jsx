import "./ColombiaFiberMap.css";

import ColombiaGeographicSvg from "./ColombiaGeographicSvg";

// Coordenadas sobre el viewBox del SVG original (471.66 x 511.06).
// Los nodos están organizados por nivel para conservar jerarquía visual.
const cities = [
  // Backbone nacional
  { id: "cartagena", name: "Cartagena", x: 158, y: 105, level: "primary", label: "left" },
  { id: "barranquilla", name: "Barranquilla", x: 220, y: 88, level: "primary", label: "top" },
  { id: "medellin", name: "Medellín", x: 188, y: 117, level: "primary", label: "left" },
  { id: "bucaramanga", name: "Bucaramanga", x: 262, y: 181, level: "primary", label: "right" },
  { id: "pereira", name: "Pereira", x: 190, y: 315, level: "primary", label: "left" },
  { id: "bogota", name: "Bogotá", x: 222, y: 262, level: "primary", label: "right" },
  { id: "cali", name: "Cali", x: 178, y: 372, level: "primary", label: "left" },
  { id: "cucuta", name: "Cúcuta", x: 292, y: 132, level: "primary", label: "right" },
  { id: "pasto", name: "Pasto", x: 164, y: 438, level: "primary", label: "right" },

  // Capitales y nodos regionales
  { id: "santa-marta", name: "Santa Marta", x: 258, y: 88, level: "regional", label: "right" },
  { id: "monteria", name: "Montería", x: 151, y: 128, level: "regional", label: "left" },
  { id: "sincelejo", name: "Sincelejo", x: 154, y: 130, level: "regional", label: "left" },
  { id: "valledupar", name: "Valledupar", x: 282, y: 104, level: "regional", label: "right" },
  { id: "riohacha", name: "Riohacha", x: 322, y: 91, level: "regional", label: "right" },
  { id: "manizales", name: "Manizales", x: 180, y: 294, level: "regional", label: "top-left" },
  { id: "armenia", name: "Armenia", x: 192, y: 337, level: "regional", label: "bottom-left" },
  { id: "ibague", name: "Ibagué", x: 211, y: 303, level: "regional", label: "right" },
  { id: "neiva", name: "Neiva", x: 230, y: 360, level: "regional", label: "right" },
  { id: "villavicencio", name: "Villavicencio", x: 292, y: 292, level: "regional", label: "right" },
  { id: "tunja", name: "Tunja", x: 242, y: 226, level: "regional", label: "right" },
  { id: "popayan", name: "Popayán", x: 193, y: 399, level: "regional", label: "left" },
  { id: "florencia", name: "Florencia", x: 294, y: 399, level: "regional", label: "right" },
  { id: "yopal", name: "Yopal", x: 324, y: 226, level: "regional", label: "right" },
  { id: "arauca", name: "Arauca", x: 369, y: 204, level: "regional", label: "right" },
  { id: "quibdo", name: "Quibdó", x: 135, y: 205, level: "regional", label: "left" },

  { id: "mocoa", name: "Mocoa", x: 236, y: 448, level: "regional", label: "right" },
  { id: "leticia", name: "Leticia", x: 335, y: 480, level: "regional", label: "bottom" },
  { id: "vichada", name: "Vichada", x: 384, y: 266, level: "regional", label: "right" },
  { id: "guainia", name: "Guainía", x: 382, y: 337, level: "regional", label: "right" },
  { id: "putumayo", name: "Putumayo", x: 224, y: 468, level: "regional", label: "left" },
  { id: "amazonas", name: "Amazonas", x: 344, y: 466, level: "local", label: "bottom" },

  // Municipios y poblaciones conectadas a los corredores regionales
  { id: "lorica", name: "Lorica", x: 130, y: 160, level: "local", label: "left" },
  { id: "el-banco", name: "El Banco", x: 272, y: 126, level: "local", label: "right" },
  { id: "apartado", name: "Apartadó", x: 132, y: 151, level: "local", label: "left" },
  { id: "rionegro", name: "Rionegro", x: 202, y: 150, level: "local", label: "right" },
  { id: "doradal", name: "Doradal", x: 230, y: 218, level: "local", label: "right" },
  { id: "la-dorada", name: "La Dorada", x: 238, y: 248, level: "local", label: "right" },
  { id: "honda", name: "Honda", x: 207, y: 266, level: "local", label: "left" },
  { id: "chia", name: "Chía", x: 224, y: 245, level: "local", label: "left" },
  { id: "tunja-norte", name: "Duitama", x: 254, y: 210, level: "local", label: "right" },
  { id: "sogamoso", name: "Sogamoso", x: 266, y: 222, level: "local", label: "right" },
  { id: "girardot", name: "Girardot", x: 220, y: 285, level: "local", label: "left" },
  { id: "fusagasuga", name: "Fusagasugá", x: 232, y: 280, level: "local", label: "right" },
  { id: "acacias", name: "Acacías", x: 263, y: 296, level: "local", label: "right" },
  { id: "puerto-lopez", name: "Puerto López", x: 283, y: 306, level: "local", label: "right" },
  { id: "granada", name: "Granada", x: 318, y: 332, level: "local", label: "left" },
  { id: "san-jose", name: "San José del Guaviare", x: 290, y: 350, level: "local", label: "right" },
  { id: "cartago", name: "Cartago", x: 160, y: 337, level: "local", label: "left" },
  { id: "buga", name: "Buga", x: 173, y: 354, level: "local", label: "left" },
  { id: "tulua", name: "Tuluá", x: 193, y: 356, level: "local", label: "right" },
  { id: "buenaventura", name: "Buenaventura", x: 106, y: 334, level: "local", label: "left" },
  { id: "tumaco", name: "Tumaco", x: 135, y: 464, level: "local", label: "left" },
  { id: "ipiales", name: "Ipiales", x: 160, y: 451, level: "local", label: "right" },
  { id: "puerto-asis", name: "Puerto Asís", x: 218, y: 453, level: "local", label: "left" },
  { id: "garzon", name: "Garzón", x: 238, y: 375, level: "local", label: "right" },
  { id: "pitalito", name: "Pitalito", x: 215, y: 416, level: "local", label: "left" },

];

// Conexiones jerárquicas: backbone nacional, corredores regionales y última milla.
// Ajuste visual sobre el croquis: conserva la red existente, pero reparte
// los nodos por las regiones reales del territorio nacional.
const visualCoordinateAdjustments = {
  medellin: [178, 132],
  monteria: [136, 143],
  manizales: [180, 294],
  armenia: [192, 337],
  ibague: [211, 303],
  popayan: [165, 408],
  quibdo: [108, 221],
  cucuta: [304, 151],
  pasto: [164, 438],
  acacias: [310, 302],
  "puerto-lopez": [344, 314],
  "san-jose": [340, 360],
  tulua: [176, 365],
  "puerto-asis": [224, 462],
  garzon: [250, 385],
  pitalito: [220, 425],
};

cities.forEach((city) => {
  const adjustment = visualCoordinateAdjustments[city.id];
  if (adjustment) {
    [city.x, city.y] = adjustment;
  }
});

// Coordenadas geográficas de los nodos principales. Se convierten al mismo
// sistema EPSG:9377 usado para construir la capa SVG departamental.
const geographicCoordinates = {
  cartagena: [-75.4794, 10.391],
  barranquilla: [-74.7813, 10.9685],
  medellin: [-75.5636, 6.2518],
  bucaramanga: [-73.1198, 7.1193],
  pereira: [-75.6946, 4.8143],
  bogota: [-74.0721, 4.711],
  cali: [-76.532, 3.4516],
  cucuta: [-72.5078, 7.8891],
  pasto: [-77.2811, 1.2136],
  "santa-marta": [-74.0721, 11.2408],
  monteria: [-75.8814, 8.748],
  sincelejo: [-75.3978, 9.3047],
  valledupar: [-73.2532, 10.463],
  riohacha: [-72.9077, 11.544],
  manizales: [-75.5174, 5.0703],
  armenia: [-75.6811, 4.5339],
  ibague: [-75.2322, 4.4389],
  neiva: [-75.2819, 2.9273],
  villavicencio: [-73.6266, 4.142],
  tunja: [-73.3576, 5.5353],
  popayan: [-76.6147, 2.4448],
  florencia: [-75.6062, 1.614],
  yopal: [-72.3959, 5.3378],
  arauca: [-70.7591, 7.0847],
  quibdo: [-76.6611, 5.6947],
  mocoa: [-76.652, 1.152],
  // Ajustes mínimos hacia el interior para que los marcadores costeros y de frontera
  // no queden sobre el borde simplificado del contorno departamental.
  leticia: [-69.9403, -3.82],
  vichada: [-70.77, 6.19],
  guainia: [-67.9239, 3.8653],
  ipiales: [-77.6446, 0.8303],
  // Nodos secundarios: se proyectan con el mismo sistema que el mapa departamental.
  "el-banco": [-73.975, 9.002],
  apartado: [-76.625, 7.883],
  rionegro: [-75.374, 6.155],
  doradal: [-74.75, 5.9],
  "la-dorada": [-74.665, 5.45],
  honda: [-74.735, 5.21],
  chia: [-74.063, 4.86],
  "tunja-norte": [-73.03, 5.83],
  sogamoso: [-72.93, 5.72],
  girardot: [-74.8, 4.3],
  fusagasuga: [-74.36, 4.34],
  acacias: [-73.76, 3.99],
  "puerto-lopez": [-72.96, 4.09],
  granada: [-73.37, 3.55],
  "san-jose": [-72.64, 2.57],
  cartago: [-75.91, 4.75],
  buga: [-76.3, 3.9],
  tulua: [-76.2, 4.08],
  buenaventura: [-77.02, 3.88],
  "puerto-asis": [-76.5, 0.51],
  garzon: [-75.63, 2.2],
  pitalito: [-76.05, 1.85],
  putumayo: [-76.55, 0.95],
  amazonas: [-72.65, -2.35],
  lorica: [-75.85, 9.1],
  tumaco: [-78.48, 1.92],
};

function projectGeographicCoordinate([longitude, latitude]) {
  const semiMajorAxis = 6378137;
  const flattening = 1 / 298.257222101;
  const eccentricitySquared = flattening * (2 - flattening);
  const secondEccentricitySquared = eccentricitySquared / (1 - eccentricitySquared);
  const scale = 0.9992;
  const originLongitude = (-73 * Math.PI) / 180;
  const originLatitude = (4 * Math.PI) / 180;
  const longitudeRadians = (longitude * Math.PI) / 180;
  const latitudeRadians = (latitude * Math.PI) / 180;
  const deltaLongitude = longitudeRadians - originLongitude;
  const sineLatitude = Math.sin(latitudeRadians);
  const cosineLatitude = Math.cos(latitudeRadians);
  const tangentLatitude = Math.tan(latitudeRadians);
  const radiusPrimeVertical = semiMajorAxis / Math.sqrt(1 - eccentricitySquared * sineLatitude ** 2);
  const tangentSquared = tangentLatitude ** 2;
  const cosineSquared = secondEccentricitySquared * cosineLatitude ** 2;
  const meridionalArc = (latitudeValue) => {
    const e2 = eccentricitySquared;
    return semiMajorAxis * (
      (1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * latitudeValue
      - (3 * e2 / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * latitudeValue)
      + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * latitudeValue)
      - (35 * e2 ** 3 / 3072) * Math.sin(6 * latitudeValue)
    );
  };
  const arc = meridionalArc(latitudeRadians);
  const originArc = meridionalArc(originLatitude);
  const a = cosineLatitude * deltaLongitude;
  const x = 5000000 + scale * radiusPrimeVertical * (
    a + ((1 - tangentSquared + cosineSquared) * a ** 3) / 6
      + ((5 - 18 * tangentSquared + tangentSquared ** 2 + 72 * cosineSquared - 58 * secondEccentricitySquared) * a ** 5) / 120
  );
  const y = 2000000 + scale * (
    arc - originArc + radiusPrimeVertical * tangentLatitude * (
      a ** 2 / 2 + ((5 - tangentSquared + 9 * cosineSquared + 4 * cosineSquared ** 2) * a ** 4) / 24
      + ((61 - 58 * tangentSquared + tangentSquared ** 2 + 600 * cosineSquared - 330 * secondEccentricitySquared) * a ** 6) / 720
    )
  );
  return [
    ((x - 4047822.4541) / (5684465.2776 - 4047822.4541)) * 471.66,
    511.06 - ((y - 1090467.2919) / (3053706.7068 - 1090467.2919)) * 511.06,
  ];
}

cities.forEach((city) => {
  const coordinate = geographicCoordinates[city.id];
  if (coordinate) {
    [city.x, city.y] = projectGeographicCoordinate(coordinate);
  }
});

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
  ["arauca", "vichada", -8, "regional"], ["vichada", "guainia", 10, "regional"],
  ["florencia", "leticia", -18, "regional"], ["mocoa", "leticia", 12, "regional"],
  ["florencia", "putumayo", 8, "regional"], ["guainia", "amazonas", 10, "regional"],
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
  ["mocoa", "putumayo", -4, "local"], ["putumayo", "amazonas", 8, "local"],
  ["leticia", "amazonas", -5, "local"],
];

const cityById = Object.fromEntries(cities.map((city) => [city.id, city]));

// Todos los nodos permanecen visibles; solo se rotulan los puntos más útiles
// para conservar la densidad de la red sin convertirla en ruido visual.
const visibleLabelIds = new Set([
  "cartagena", "barranquilla", "medellin", "bucaramanga", "pereira", "bogota", "cali", "cucuta", "pasto",
  "santa-marta", "monteria", "valledupar", "riohacha", "manizales", "armenia", "ibague", "neiva",
  "villavicencio", "tunja", "popayan", "florencia", "yopal", "arauca", "quibdo", "mocoa", "leticia",
  "vichada", "guainia", "putumayo", "amazonas",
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

const routePhaseStart = { trunk: 0, regional: 2.4, local: 5.6 };
const routePhaseGap = { trunk: 0.22, regional: 0.13, local: 0.08 };

function routeAnimationStyle(route, index) {
  const type = route[3];
  const phaseIndex = routes
    .slice(0, index)
    .filter((candidate) => candidate[3] === type).length;
  const delay = routePhaseStart[type] + phaseIndex * routePhaseGap[type];

  return {
    "--route-delay": `${delay.toFixed(2)}s`,
    "--pulse-delay": `${(delay + 2.2).toFixed(2)}s`,
  };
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
            <ColombiaGeographicSvg />

            <svg className="fiber-map__routes" viewBox="0 0 471.66 511.06" preserveAspectRatio="none" role="img" aria-label="Rutas de fibra óptica entre ciudades y municipios de Colombia">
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
                  <path
                    className={`route-${route[3]}`}
                    key={`glow-${index}`}
                    d={routePath(route)}
                    pathLength="1"
                    style={routeAnimationStyle(route, index)}
                  />
                ))}
              </g>
              <g className="fiber-map__route-line">
                {routes.map((route, index) => (
                  <path
                    className={`route-${route[3]}`}
                    key={index}
                    d={routePath(route)}
                    pathLength="1"
                    style={routeAnimationStyle(route, index)}
                  />
                ))}
              </g>
              <g className="fiber-map__signal-pulses" aria-hidden="true">
                {routes.map((route, index) => {
                  const path = routePath(route);
                  const type = route[3];

                  return (
                    <circle
                      className={`signal-${type}`}
                      key={`pulse-${index}`}
                      r={type === "trunk" ? 1.55 : type === "regional" ? 1.15 : 0.8}
                      style={routeAnimationStyle(route, index)}
                    >
                      <animateMotion
                        dur={type === "trunk" ? "3.8s" : type === "regional" ? "4.6s" : "5.4s"}
                        begin={routeAnimationStyle(route, index)["--pulse-delay"]}
                        repeatCount="indefinite"
                        path={path}
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0"
                        dur={type === "trunk" ? "3.8s" : type === "regional" ? "4.6s" : "5.4s"}
                        begin={routeAnimationStyle(route, index)["--pulse-delay"]}
                        repeatCount="indefinite"
                      />
                    </circle>
                  );
                })}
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
