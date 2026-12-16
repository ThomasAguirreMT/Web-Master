import "./carruselCanales.css";

export default function CarruselCanales({ titulo, canales }) {
  return (
    <section className="canales-section">

      {titulo && (
        <div className="canales-header">
          <span className="canales-pill">
            {titulo}
          </span>
        </div>
      )}

      <div className="canales-grid">

        <div className="canales-track">
          {canales.map((canal, index) => (
            <article
              className="canal-card"
              key={`${canal.nombre}-${canal.canal}-${index}`}
            >

              <div className="canal-logo">
                <img
                  src={canal.logo}
                  alt={`Logo ${canal.nombre}`}
                  loading="lazy"
                  decoding="async"
                  width={80}
                  height={55}
                />
              </div>

              <h3>
                {canal.nombre}
              </h3>

              <span className="canal-numero">
                Canal {canal.canal}
              </span>

            </article>
          ))}
        </div>
      </div>

    </section>
  );
}