import "./HeroVideo.css";

export default function HeroVideo() {
  return (
    <section className="hero-section">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/images/herovideo.MP4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="hero-overlay">
        <h1 className="hero-heading">Akshayashree Ranganathan</h1>
        <p className="hero-subheading">Evoking emotions through art</p>
      </div>
    </section>
  );
}
