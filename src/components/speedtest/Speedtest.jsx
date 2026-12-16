import "./Speedtest.css";

export default function SpeedTest() {
  return (
    <section className="speedtest">
      <div className="speedtest-glow" />

      <header className="speedtest-header">
        <p className="speedtest-kicker">Conoce tu conexión</p>
        <h1>Prueba la velocidad de tu Internet</h1>
        <p>
          Haz la prueba directamente desde esta página y revisa si tu conexión
          está funcionando como debería.
        </p>
      </header>

      {/* La prueba queda antes de las recomendaciones para que sea lo primero que encuentre el usuario. */}
      <section className="speedtest-card" aria-labelledby="speedtest-title">
        <div className="speedtest-card-header">
          <div>
            <p className="section-label">Prueba en línea</p>
            <h2 id="speedtest-title">Mide tu conexión</h2>
            <p>
              Presiona el botón de inicio dentro del medidor y espera a que
              termine. El resultado mostrará tu descarga, carga y ping.
            </p>
          </div>
        </div>

        <div className="speedtest-frame-container">
          <iframe
            title="Prueba de velocidad de Internet"
            src="https://webmaster.speedtestcustom.com"
            className="speedtest-frame"
            frameBorder="0"
            loading="lazy"
            allow="fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>

      <section className="speedtest-help" aria-labelledby="help-title">
        <div className="help-heading">
          <p className="section-label">Para obtener un resultado confiable</p>
          <h2 id="help-title">¿Cómo hacer la prueba?</h2>
          <p className="help-description">
            Sigue estos pasos sencillos antes de iniciar el medidor.
          </p>
        </div>

        <ol className="recommendations">
          <li>
            <span className="step-number">01</span>
            <div>
              <strong>Conéctate al equipo que quieres revisar</strong>
              <p>Si es posible, utiliza un cable de red (Ethernet).</p>
            </div>
          </li>
          <li>
            <span className="step-number">02</span>
            <div>
              <strong>Cierra lo que esté usando Internet</strong>
              <p>Pausa descargas, videos, videojuegos y videollamadas.</p>
            </div>
          </li>
          <li>
            <span className="step-number">03</span>
            <div>
              <strong>Inicia la prueba</strong>
              <p>Presiona comenzar y espera hasta que el medidor finalice.</p>
            </div>
          </li>
          <li>
            <span className="step-number">04</span>
            <div>
              <strong>Compara el resultado</strong>
              <p>Haz dos mediciones en diferentes momentos del día.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="speedtest-info" aria-label="Qué significa cada resultado">
        <div className="info-card">
          <div className="info-icon">↓</div>
          <h3>Descarga</h3>
          <p>La rapidez con la que recibes información, ves videos o navegas.</p>
        </div>
        <div className="info-card">
          <div className="info-icon">↑</div>
          <h3>Carga</h3>
          <p>La rapidez con la que envías archivos o participas en videollamadas.</p>
        </div>
        <div className="info-card">
          <div className="info-icon">ms</div>
          <h3>Ping</h3>
          <p>El tiempo que tarda tu conexión en responder al servidor.</p>
        </div>
      </section>
    </section>
  );
}
