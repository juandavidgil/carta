
import { useRef, useState } from "react";
import { Headphones, Play, Pause } from "lucide-react";

const audios = [
  {
    title: "Algo que quiero decirte",
    description: "Un mensaje que sale directamente de mi corazón.",
    src: "/audios/audio-01.mp3"
  },
  {
    title: "Para cuando me extrañes",
    description: "Quiero acompañarte incluso cuando no esté cerca.",
    src: "/audios/audio-02.mp3"
  }
];

function AudioSection() {
  const audioRef = useRef(null);
  const [activeAudio, setActiveAudio] = useState(null);
  const [playing, setPlaying] = useState(false);

  const playAudio = async (audio, index) => {
    if (activeAudio === index && playing) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }

    if (activeAudio === index) {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.error(error);
      }
      return;
    }

    audioRef.current.pause();
    audioRef.current.src = audio.src;

    setActiveAudio(index);

    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch (error) {
      setPlaying(false);
      console.error("No se pudo reproducir el audio:", error);
    }
  };

  return (
    <section id="voz" className="section audio-section">
      <div className="section-heading">
        <span className="eyebrow">UN MENSAJE ESPECIAL</span>
        <h2>Un poquito de mi voz</h2>
        <p>
          Porque hay palabras que quiero que escuches,
          no solamente que leas.
        </p>
      </div>

      <audio
        ref={audioRef}
        onEnded={() => setPlaying(false)}
      />

      <div className="audio-list">
        {audios.map((audio, index) => {
          const isActive = activeAudio === index && playing;

          return (
            <article className="audio-card" key={audio.src}>
              <div className="audio-icon">
                <Headphones size={25} />
              </div>

              <div className="audio-details">
                <h3>{audio.title}</h3>
                <p>{audio.description}</p>
              </div>

              <button
                className="audio-play"
                onClick={() => playAudio(audio, index)}
                aria-label={isActive ? "Pausar audio" : "Reproducir audio"}
              >
                {isActive ? <Pause /> : <Play />}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AudioSection;
