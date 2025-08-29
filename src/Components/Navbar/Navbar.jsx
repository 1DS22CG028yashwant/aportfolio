import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">Akshayashree Ranganathan</div>
        <nav className="navbar-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#gallery">Art</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
