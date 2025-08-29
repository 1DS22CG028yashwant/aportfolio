import React from "react";
import "./AboutMe.css";

export default function AboutMe() {
  return (
    <section id="about" className="about-section">
      {/* About Content */}
      <div className="about-container expanded">
        <div className="about-content">
          <h2 className="about-heading">About Me</h2>
          <hr className="about-divider" />
          <p className="about-tagline">
            Visual Artist · Illustrator · Storyteller
          </p>
          <p className="about-description">
            I am <strong>Akshayashree Ranganathan</strong>, a visual artist whose work
            reflects emotion through color, rhythm, and form. My journey interweaves
            traditional techniques with modern sensibilities, capturing moments of culture,
            introspection, and narrative. Every piece I create seeks to invite the viewer
            into a shared human experience — quietly profound, yet deeply expressive.
          </p>
        </div>
      </div>
    </section>
  );
}
