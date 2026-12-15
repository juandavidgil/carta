
import { Heart } from "lucide-react";

const chapters = [
  {
    number: "01",
    title: "Desde que llegaste",
    text: "No sé en qué momento te convertiste en alguien tan especial para mí. Solo sé que desde que estás en mi vida, hay muchas razones más para sonreír."
  },
  {
    number: "02",
    title: "Lo que significas",
    text: "Quiero que sepas que eres una persona increíble. Me encanta poder compartir momentos contigo, conocerte cada día un poquito más y descubrir todas esas cosas que te hacen única."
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
        <p>
          Algunas cosas merecen ser leídas despacio.
        </p>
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
