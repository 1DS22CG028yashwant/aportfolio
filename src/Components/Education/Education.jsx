import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <h2 className="education-heading">Education</h2>

        <div className="education-block">
          <div className="edu-details">
            <h3 className="edu-degree">Bachelor of Commerce (Honours)</h3>
            <p className="edu-institution">Christ (Deemed to be University)</p>
            <span className="edu-year">2024 – 2027</span>
          </div>
        </div>

        <div className="education-block">
          <div className="edu-details">
            <h3 className="edu-degree">Higher Secondary School</h3>
            <p className="edu-institution">GRD Public School, Coimbatore</p>
            <span className="edu-year">2022 – 2024</span>
          </div>
        </div>
      </div>
    </section>
  );
}
