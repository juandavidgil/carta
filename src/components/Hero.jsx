import { Heart, ChevronDown } from "lucide-react";

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-glow"></div>

      <div className="hero-content">
        <span className="eyebrow">
          UNA PEQUEÑA HISTORIA HECHA PARA TI
        </span>

        <Heart
          className="hero-heart"
          size={45}
          fill="currentColor"
        />

        <h1>
          Para ti,
          <br />
          <span>Mi Princesa</span>
        </h1>

        <p>
          Hay sentimientos que no caben en un mensaje,
          recuerdos que merecen ser guardados y personas
          que hacen que todo sea más bonito.
        </p>

        <a href="#sentimientos" className="primary-button">
          Descubre lo que preparé para ti
          <Heart size={17} />
        </a>

        <div className="scroll-indicator">
          <ChevronDown size={23} />
          <span>Continúa leyendo</span>
        </div>
      </div>

      <div className="hero-decoration decoration-one">♡</div>
      <div className="hero-decoration decoration-two">✿</div>
      <div className="hero-decoration decoration-three">♡</div>
    </section>
  );
}

export default Hero;
