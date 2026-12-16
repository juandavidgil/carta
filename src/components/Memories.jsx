
import { Camera } from "lucide-react";
import momento from "../assets/2.jpeg"
import sonrisa from "../assets/1.jpeg"
import nosotros from "../assets/nosotros.jpeg"
const memories = [
  {
    image: momento,
    title: "Un momento especial",
    description: "Uno que jamas voy a olvidar"
  },
  {
    image: sonrisa,
    title: "Una sonrisa tuya",
    description: "La que tanto me enamora"
  },
  {
    image: nosotros,
    title: "Nosotros",
    description: "A tu lado es mucho mas bonito todo"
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
