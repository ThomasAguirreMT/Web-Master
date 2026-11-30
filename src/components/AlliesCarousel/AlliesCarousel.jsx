import "./AlliesCarousel.css";

import inttelgo from "../../assets/aliados/inttelgo.svg";
import logoodatamorado from "../../assets/aliados/logoodatamorado.svg";
import pit from "../../assets/aliados/pits.svg";
import vectoredgeuno from "../../assets/aliados/vectoredgeuno.svg";
import vectorhurricane from "../../assets/aliados/vectorhurricane.svg";
import cougent from "../../assets/aliados/cougent.webp";
import equinix from "../../assets/aliados/equinix.webp";
import teas from "../../assets/aliados/logoteas.svg";
import buho from "../../assets/aliados/Buho.svg";
import alibaba from "../../assets/aliados/logoalibaba.svg";

export default function AlliesCarousel() {
  const logos = [
    { src: inttelgo, alt: "Inttelgo" },
    { src: logoodatamorado, alt: "Odata" },
    { src: pit, alt: "PIT Colombia" },
    { src: teas, alt: "TEAS" },
    { src: buho, alt: "Buho" },
    { src: vectoredgeuno, alt: "Vector Edge" },
    { src: vectorhurricane, alt: "Vector Hurricane" },
    { src: cougent, alt: "Cougent" },
    { src: equinix, alt: "Equinix" },
    { src: alibaba, alt: "Logo alibaba" },

  ];

  const carouselLogos = [...logos, ...logos];

  return (
    <section className="allies-section" aria-labelledby="allies-title">
      <div className="allies-heading">
        <div className="allies-heading-line" aria-hidden="true" />
        <h2 id="allies-title">NUESTROS ALIADOS</h2>
        <p>
          Construimos soluciones confiables junto a aliados tecnológicos de
          clase mundial.
        </p>
      </div>

      <div className="allies-showcase">

        <div className="carousel" aria-label="Aliados tecnológicos">
          <div className="carousel-track">
            {carouselLogos.map((logo, index) => (
              <div className="carousel-item" key={`${logo.alt}-${index}`}>
                <img
                  src={logo.src}
                  alt={index < logos.length ? logo.alt : ""}
                  aria-hidden={index >= logos.length}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
