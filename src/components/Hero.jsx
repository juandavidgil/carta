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
          Antes de, recuerda siempre que eres mi todo,
          la mujer de mi vida y como te he dicho siempre 
          a la que quiero amar por siempre.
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
