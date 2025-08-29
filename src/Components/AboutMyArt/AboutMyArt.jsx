import { useNavigate } from 'react-router-dom';
import './AboutMyArt.css';

export default function AboutMyArt() {
  const navigate = useNavigate();

  return (
    <section id="art" className="about-art-section">
      <div className="about-art-container">
        <h2 className="about-art-title">About Her Art</h2>
        <p className="about-art-description">
          Akshaya’s art captures emotions, stories, and memories through brushstrokes. She blends realism with expressionism, exploring nature, human form, and surreal imagination. Her palette choices and textures reflect a signature style rooted in warmth and depth.
        </p>
        <button
          className="enter-museum-button"
          onClick={() => navigate('/museum')}
        >
          Enter Museum
        </button>
      </div>
    </section>
  );
}
