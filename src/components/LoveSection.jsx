
import { Heart } from "lucide-react";
const chapters = [
  {
    number: "01",
    title: "Desde que llegaste",
    text: "Soy la persona mas feliz y desde esa noche siempre he tenido una razón para sonreir, ahora eres mi vida entera, te amo."
  },
  {
    number: "02",
    title: "Lo que significas",
    text: "Decir que eres mi todo y mi mundo se queda muy corto a lo que significas para mi, eres lo mas especial, lo que adoro a morir y por quien ire siempre hasta final sin importar nada."
  },
  {
    number: "03",
    title: "Mi elección",
    text: "No quiero prometerte una vida perfecta. Quiero prometerte que seguiré eligiéndote, que cuidaré lo bonito que estamos construyendo y que siempre tendrás un lugar especial en mi corazón."
  }
];

function LoveSection() {
  return (
    <section id="sentimientos" className="section love-section">
      <div className="section-heading">
        <span className="eyebrow">UN POQUITO DE MI CORAZÓN</span>
        <h2>Hay tanto que quiero decirte</h2>
      {/*   <p>
          Algunas cosas merecen ser leídas despacio.
        </p> */}
      </div>

      <div className="chapters">
        {chapters.map((chapter) => (
          <article className="chapter-card" key={chapter.number}>
            <span className="chapter-number">{chapter.number}</span>
            <Heart size={21} className="chapter-heart" />
            <h3>{chapter.title}</h3>
            <p>{chapter.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LoveSection;
