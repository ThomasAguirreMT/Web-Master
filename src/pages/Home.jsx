import { Fragment, useEffect } from "react";

import HeroSlider from "../components/hero/HeroSlider";
import About from "../components/about/about";
import Porqueelegirnos from "../components/porqueelegirnos/porqueelegirnos";
import Cobertura from "../components/cobertura/cobertura";
import Servicios from "../components/servicios/servicios";
import FloatingButtons from "../components/FloatingButtons/FloatingButtons";
import AlliesCarousel from "../components/AlliesCarousel/AlliesCarousel";
import ColombiaFiberMap from "../components/ColombiaFiberMap/ColombiaFiberMap";






const Home = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeroSlider />
            <ColombiaFiberMap />

      <About />
      <Porqueelegirnos />
      <Cobertura />
      <Servicios />
      <AlliesCarousel />
    </>
  )




};

export default Home;
