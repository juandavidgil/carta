
import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

function FinalSurprise() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="final" className="final-section">
      <div className="final-content">
        <Sparkles size={35} className="final-sparkle" />

        <span className="eyebrow">
          ANTES DE QUE TE VAYAS...
        </span>

        <h2>
          Todavía tengo algo
          <br />
          que decirte.
        </h2>

        <p>
          Llegaste hasta aquí y quiero regalarte
          una última sorpresa.
        </p>

        {!revealed ? (
          <button
            className="primary-button"
            onClick={() => setRevealed(true)}
          >
            Descubrir mi sorpresa
            <Heart size={18} />
          </button>
        ) : (
          <div className="final-reveal">
            <Heart
              size={43}
              fill="currentColor"
              className="final-heart"
            />

            <h3>Laura Nicole...</h3>

            <p>
              Si pudiera volver al comienzo de nuestro amor,
              volvería sin pensarlo.
              <br /><br />
              Gracias por existir, por ser tú y por
              permitirme compartir esta parte de mi vida
              contigo.
              <br /><br />
              No sé qué nos espera mañana, pero hay algo
              que sí sé: quiero seguir creando recuerdos
              bonitos a tu lado.
              <br /><br />
              <strong>Te amo amor de mi vida. ❤️</strong>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default FinalSurprise;
