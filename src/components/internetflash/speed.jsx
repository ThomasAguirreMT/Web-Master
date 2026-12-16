import "./desarrolloHero.css";

import videoFondo from "../../assets/internet/videointernetdedicado.webm";

export default function DesarrolloHero() {
  return (
    <section className="desarrollo-hero">

      {/* VIDEO DE FONDO */}
      <video
        className="desarrollo-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={videoFondo} type="video/webm" />
      </video>

      {/* CAPA OSCURA */}
      <div className="desarrollo-overlay"></div>

      {/* CONTENIDO */}
      <div className="desarrollo-content">

        

        <h1 className="hero-title">
          <span className="hero-line hero-line-1">
            INTERNET
          </span>

          <span className="hero-line hero-line-2">
            DEDICADO
          </span>

          <span className="hero-line hero-line-3">
            DE ALTA VELOCIDAD
          </span>
        </h1>

        <div className="hero-info">
          <a
            className="hero-button"
            href="https://wa.me/573176683567?text=¡Hola!%20Estoy%20interesado%20en%20adquiri%20el%20servicio%20de%20internet%20dedicado"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos de tu proyecto
          </a>

        </div>

      </div>

      {/* TEXTO DECORATIVO */}
      <div className="hero-side">
        CONECTIVIDAD • VELOCIDAD • ESTABILIDAD
      </div>

   

    </section>
  );
}
