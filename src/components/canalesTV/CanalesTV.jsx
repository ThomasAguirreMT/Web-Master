import { useEffect, useState } from "react";
import CarruselCanales from "../carruselCanales/CarruselCanales";
import "./canalesTV.css";

const CATEGORIAS = [
  { titulo: "Nacionales", key: "nacionales" },
  { titulo: "Deportes", key: "deportes" },
  { titulo: "Culturales", key: "culturales" },
  { titulo: "Infantiles", key: "infantiles" },
  { titulo: "Películas", key: "peliculas" },
  { titulo: "Series", key: "series" },
  { titulo: "Variedades", key: "variedades" },
  { titulo: "Musicales", key: "musicales" },
  { titulo: "Noticias", key: "noticias" },
  { titulo: "Religiosos", key: "religiosos" },
];

export default function CanalesTV() {
  const [categoriaActiva, setCategoriaActiva] = useState("nacionales");
  const [canalesActivos, setCanalesActivos] = useState([]);
  const [cache, setCache] = useState({});
  const [conteo, setConteo] = useState({});
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let cancelado = false;

    const cargarCanales = async () => {
      try {
        setCargando(true);

        const mod = await import(
          "../../assets/television/canales/canalesData"
        );

        // Contar canales
        if (Object.keys(conteo).length === 0) {
          const counts = {};

          CATEGORIAS.forEach((categoria) => {
            counts[categoria.key] = (mod[categoria.key] || []).length;
          });

          setConteo(counts);
        }

        // Utilizar cache
        if (cache[categoriaActiva]) {
          setCanalesActivos(cache[categoriaActiva]);
          setCargando(false);
          return;
        }

        const data = mod[categoriaActiva] || [];

        if (!cancelado) {
          setCache((prev) => ({
            ...prev,
            [categoriaActiva]: data,
          }));

          setCanalesActivos(data);
          setCargando(false);
        }
      } catch (error) {
        console.error("Error cargando canales:", error);

        if (!cancelado) {
          setCanalesActivos([]);
          setCargando(false);
        }
      }
    };

    cargarCanales();

    return () => {
      cancelado = true;
    };
  }, [categoriaActiva]);

  const categoriaSeleccionada =
    CATEGORIAS.find((categoria) => categoria.key === categoriaActiva);

  return (
    <section className="tv">

      {/* HEADER */}
      <div className="tv-header">


        <h1>
          Nuestra programación
        </h1>

        <p>
          Disfruta de una amplia variedad de canales organizados
          por categorías para que encuentres fácilmente tus contenidos favoritos.
        </p>

      </div>


      {/* CONTENIDO */}
      <div className="tv-container">

        {/* CATEGORÍAS */}
        <aside className="tv-sidebar">

          <div className="tv-sidebar-title">
            <span>Categorías</span>
            <small>{CATEGORIAS.length}</small>
          </div>

          <div className="tv-mobile-select">
            <label htmlFor="tv-category-select">
              Selecciona una categoría
            </label>

            <div className="tv-select-control">
              <select
                id="tv-category-select"
                value={categoriaActiva}
                onChange={(event) =>
                  setCategoriaActiva(event.target.value)
                }
              >
                {CATEGORIAS.map((categoria) => (
                  <option key={categoria.key} value={categoria.key}>
                    {categoria.titulo} ({conteo[categoria.key] ?? "-"})
                  </option>
                ))}
              </select>

              <span className="tv-select-chevron" aria-hidden="true">
                ⌄
              </span>
            </div>
          </div>

          <div className="tv-categories">

            {CATEGORIAS.map((categoria) => {

              const activo =
                categoriaActiva === categoria.key;

              return (
                <button
                  key={categoria.key}
                  type="button"
                  className={`tv-item ${activo ? "active" : ""}`}
                  onClick={() =>
                    setCategoriaActiva(categoria.key)
                  }
                >

                  <span className="tv-item-name">
                    {categoria.titulo}
                  </span>

                  <span className="tv-item-right">

                    <span className="tv-badge">
                      {conteo[categoria.key] ?? "-"}
                    </span>

                    <span className="tv-arrow">
                      →
                    </span>

                  </span>

                </button>
              );

            })}

          </div>

        </aside>


        {/* CONTENIDO DE CANALES */}
        <main className="channels-content">

          <div className="channels-panel">

            {/* CABECERA DEL PANEL */}
            <div className="channels-header">

              <div>

                <span className="channels-label">
                  CANALES DISPONIBLES
                </span>

                <h2>
                  {categoriaSeleccionada?.titulo}
                </h2>

              </div>

              <div className="channels-count">

                <strong>
                  {conteo[categoriaActiva] ?? 0}
                </strong>

                <span>
                  canales
                </span>

              </div>

            </div>


            {/* CANALES */}
            <div className="channels-body">

              {cargando ? (

                <div className="tv-loader">

                  <div className="tv-spinner" />

                  <p>
                    Cargando canales...
                  </p>

                </div>

              ) : canalesActivos.length === 0 ? (

                <div className="tv-empty">

                  <div className="tv-empty-icon">
                    TV
                  </div>

                  <h3>
                    No hay canales disponibles
                  </h3>

                  <p>
                    Actualmente no tenemos canales registrados
                    en esta categoría.
                  </p>

                </div>

              ) : (

                <CarruselCanales
                  canales={canalesActivos}
                />

              )}

            </div>


            {/* FOOTER */}
            {!cargando && canalesActivos.length > 0 && (
              <div className="channels-footer">

                <span>
                  La disponibilidad de los canales puede variar
                  según el plan contratado.
                </span>

              </div>
            )}

          </div>

        </main>

      </div>

    </section>
  );
}