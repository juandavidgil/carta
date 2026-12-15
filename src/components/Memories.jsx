
import { Camera } from "lucide-react";

const memories = [
  {
    image: "/images/recuerdo-01.jpg",
    title: "Un momento especial",
    description: "Un recuerdo que siempre quiero conservar."
  },
  {
    image: "/images/recuerdo-02.jpg",
    title: "Una sonrisa tuya",
    description: "De esas que hacen que todo valga la pena."
  },
  {
    image: "/images/recuerdo-03.jpg",
    title: "Nosotros",
    description: "Porque nuestros momentos merecen un lugar aquí."
  }
];

function Memories() {
  return (
    <section id="recuerdos" className="section memories-section">
      <div className="section-heading">
        <span className="eyebrow">PEQUEÑOS INSTANTES</span>
        <h2>Nuestros recuerdos</h2>
        <p>
          Fotografías de momentos que quiero guardar para siempre.
        </p>
      </div>

      <div className="memory-grid">
        {memories.map((memory, index) => (
          <article className="memory-card" key={memory.image}>
            <div className="memory-image">
              <img
                src={memory.image}
                alt={memory.title}
                loading="lazy"
              />
              <span className="memory-index">
                0{index + 1}
              </span>
            </div>

            <div className="memory-info">
              <Camera size={17} />
              <h3>{memory.title}</h3>
              <p>{memory.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Memories;
