import { useEffect, useRef, useState } from "react";
import "./carruselCanales.css";

export default function CarruselCanales({ titulo, canales }) {
  const sliderRef = useRef(null);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (!canales || canales.length <= 3) return;

    const slider = sliderRef.current;

    if (!slider) return;

    let posicion = 0;
    let intervalo;

    const iniciar = () => {
      intervalo = setInterval(() => {

        if (pausado) return;

        const maxScroll =
          slider.scrollWidth - slider.clientWidth;

        posicion += 1;

        if (posicion >= maxScroll) {
          posicion = 0;
        }

        slider.scrollTo({
          left: posicion,
          behavior: "smooth",
        });

      }, 45);
    };

    iniciar();

    return () => {
      clearInterval(intervalo);
    };

  }, [canales, pausado]);

  return (
    <section className="canales-section">

      {titulo && (
        <div className="canales-header">
          <span className="canales-pill">
            {titulo}
          </span>
        </div>
      )}

      <div
        ref={sliderRef}
        className="canales-slider"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
      >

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

        <div className="canales-fade canales-fade-left" />

        <div className="canales-fade canales-fade-right" />

      </div>

    </section>
  );
}