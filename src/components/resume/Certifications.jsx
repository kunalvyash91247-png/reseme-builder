import { useState } from "react";
import "../../css/ResumeBuilder.css";

function Certifications({ resumeData, setResumeData }) {

  const [certificate, setCertificate] = useState("");

  const addCertificate = () => {

    if (!certificate.trim()) {
      alert("Enter Certification");
      return;
    }

    setResumeData({

      ...resumeData,

      certifications: [
        ...resumeData.certifications,
        certificate
      ]

    });

    setCertificate("");

  };

  return (

    <div className="resume-section">

      <h2>Certifications</h2>

      <div className="skill-row">

        <input

          type="text"

          placeholder="Certification Name"

          value={certificate}

          onChange={(e) => setCertificate(e.target.value)}

        />

        <button

          className="primary-btn"

          onClick={addCertificate}

        >

          Add

        </button>

      </div>

      {resumeData.certifications.length > 0 && (

        <div className="skill-container">

          {resumeData.certifications.map((item, index) => (

            <span

              className="skill-chip"

              key={index}

            >

              🏆 {item}

            </span>

          ))}

        </div>

      )}

    </div>

  );

}

export default Certifications;