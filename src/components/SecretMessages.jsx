
import { useState } from "react";
import { LockKeyhole, Heart, Unlock } from "lucide-react";

const messages = [
  {
    title: "Ábreme cuando me extrañes",
    message: "Aunque no siempre pueda estar a tu lado, quiero que recuerdes que siempre hay alguien pensando en ti y deseando verte sonreír."
  },
  {
    title: "Ábreme cuando tengas un mal día",
    message: "Respira, mi princesa. No todos los días tienen que ser perfectos. Quiero que recuerdes lo valiosa que eres y que siempre mereces cosas bonitas."
  },
  {
    title: "Ábreme cuando quieras sonreír",
    message: "Si pudiera elegir un lugar al que regresar una y otra vez, elegiría cualquier momento en el que esté contigo."
  },
  {
    title: "Ábreme cuando necesites amor",
    message: "Aquí tienes una pequeña prueba de que alguien te quiere muchísimo y está agradecido por tenerte en su vida."
  }
];

function SecretMessages() {
  const [opened, setOpened] = useState([]);

  const toggleMessage = (index) => {
    setOpened((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <section id="mensajes" className="section secrets-section">
      <div className="section-heading">
        <span className="eyebrow">SOLAMENTE PARA TI</span>
        <h2>Pequeños secretos</h2>
        <p>
          Hay algunos mensajes que quiero que descubras
          cuando más los necesites.
        </p>
      </div>

      <div className="secret-grid">
        {messages.map((item, index) => {
          const isOpen = opened.includes(index);

          return (
            <article
              className={`secret-card ${isOpen ? "opened" : ""}`}
              key={item.title}
            >
              <div className="secret-icon">
                {isOpen ? (
                  <Unlock size={25} />
                ) : (
                  <LockKeyhole size={25} />
                )}
              </div>

              <h3>{item.title}</h3>

              {isOpen && (
                <p className="secret-message">
                  {item.message}
                </p>
              )}

              <button
                className="secret-button"
                onClick={() => toggleMessage(index)}
              >
                {isOpen ? "Cerrar mensaje" : "Descubrir mensaje"}
                <Heart size={15} />
              </button>
            </article>
          );
        })}
      </div>

      <p className="secret-counter">
        Has descubierto {opened.length} de {messages.length} mensajes.
      </p>
    </section>
  );
}

export default SecretMessages;
