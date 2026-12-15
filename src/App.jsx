
import { useRef, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoveSection from "./components/LoveSection";
import Memories from "./components/Memories";
import AudioSection from "./components/AudioSection";
import SecretMessages from "./components/SecretMessages";
import FinalSurprise from "./components/FinalSurprise";

import "./App.css";

function App() {
  const audioRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setMusicPlaying(true);
      } catch (error) {
        console.error("No se pudo reproducir la música:", error);
      }
    }
  };

  return (
    <div className="app">

      <audio
        ref={audioRef}
        src="/audios/musica.mp3"
        loop
        preload="none"
        onPause={() => setMusicPlaying(false)}
        onPlay={() => setMusicPlaying(true)}
      />

      <Navbar
        musicPlaying={musicPlaying}
        toggleMusic={toggleMusic}
      />

      <main>
        <Hero />
        <LoveSection />
        <Memories />
        <AudioSection />
        <SecretMessages />
        <FinalSurprise />
      </main>

      <footer className="footer">
        <p>Hecho con amor, especialmente para Laura Nicole.</p>
        <span>Siempre tú. ❤️</span>
      </footer>

    </div>
  );
}

export default App;
