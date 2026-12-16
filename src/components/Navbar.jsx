
import { Heart, Music, Music2 } from "lucide-react";

function Navbar({ musicPlaying, toggleMusic }) {
  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Mis sentimientos", href: "#sentimientos" },
    { label: "Recuerdos", href: "#recuerdos" },
/*     { label: "Mi voz", href: "#voz" }, */
    { label: "Mensajes", href: "#mensajes" },
  ];

  return (
    <header className="navbar">
      <a href="#inicio" className="brand">
        <Heart size={19} fill="currentColor" />
        <span>Te amo con todo mi ser corazón</span>
      </a>

      <nav className="nav-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

{/*       <button
        className="music-button"
        onClick={toggleMusic}
        aria-label={musicPlaying ? "Pausar música" : "Reproducir música"}
      >
        {musicPlaying ? <Music2 size={18} /> : <Music size={18} />}
        <span>{musicPlaying ? "Pausar" : "Música"}</span>
      </button> */}
    </header>
  );
}

export default Navbar;

