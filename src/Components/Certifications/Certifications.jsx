import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="cert-section">
      <h2 className="cert-title">My Certifications</h2>
      <div className="cert-grid">
        <div className="cert-card">
          <div className="cert-content">
            <h3>Digital Painting Masterclass</h3>
            <p className="cert-source">Udemy · 2022</p>
          </div>
        </div>
        <div className="cert-card">
          <div className="cert-content">
            <h3>Portrait Drawing Essentials</h3>
            <p className="cert-source">Skillshare · 2021</p>
          </div>
        </div>
        <div className="cert-card">
          <div className="cert-content">
            <h3>Creative Composition Techniques</h3>
            <p className="cert-source">Coursera · 2021</p>
          </div>
        </div>
      </div>
    </section>
  );
}
