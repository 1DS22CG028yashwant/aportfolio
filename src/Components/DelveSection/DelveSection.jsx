import React, { useState } from "react";
import "./DelveSection.css";

const artworks = [
  {
    title: "Madame Vigée Le Brun and Her Daughter",
    date: "1789",
    img: "/images/DSCN0074.JPG",
    description: "A famous mother-daughter portrait by Élisabeth Vigée Le Brun.",
  },
  {
    title: "Psyche Revived by Cupid's Kiss",
    date: "1787–1793",
    img: "/images/DSCN0069.JPG",
    description: "Antonio Canova’s neoclassical marble sculpture.",
  },
  {
    title: "The Cour Puget",
    date: "19th Century",
    img: "/images/DSCN0075.JPG",
    description: "A wing of the Louvre showcasing French sculptures.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0072.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0054.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0053.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0052.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0016.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0029.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0061.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0066.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN1118.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0089.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0099.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0109.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0143.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0217.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  },
  {
    title: "Diana of Versailles",
    date: "Roman copy, 1st–2nd century AD",
    img: "/images/DSCN0121.JPG",
    description: "A Roman copy of a Greek sculpture of the goddess Artemis.",
  }
  
];

const DelveGallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section className="delve-gallery" id="delve">
      <h2 className="delve-title">My ArtWorks</h2>
      <div className="gallery-grid">
        {artworks.map((item, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => setSelected(item)}
          >
            <img src={item.img} alt={item.title} loading="lazy" />
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div
            className="modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.img} alt={selected.title} />
            <div className="modal-info">
              <h3>{selected.title}</h3>
              <p className="modal-date">{selected.date}</p>
              <p>{selected.description}</p>
              <button className="close-btn" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DelveGallery;
