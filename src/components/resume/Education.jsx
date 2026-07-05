import { useState } from "react";
import "../../css/ResumeBuilder.css";

function Education({ resumeData, setResumeData }) {

  const [education, setEducation] = useState({
    college: "",
    degree: "",
    year: "",
  });

  const handleChange = (e) => {
    setEducation({
      ...education,
      [e.target.name]: e.target.value,
    });
  };

  const addEducation = () => {

    if (
      !education.college ||
      !education.degree ||
      !education.year
    ) {
      alert("Please fill all fields");
      return;
    }

    setResumeData({
      ...resumeData,
      education: [...resumeData.education, education],
    });

    setEducation({
      college: "",
      degree: "",
      year: "",
    });

  };

  return (

    <div className="resume-section">

      <h2>Education</h2>

      <div className="form-grid">

        <div className="form-group">
          <label>College</label>

          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={education.college}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Degree</label>

          <input
            type="text"
            name="degree"
            placeholder="Degree"
            value={education.degree}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Passing Year</label>

          <input
            type="text"
            name="year"
            placeholder="Passing Year"
            value={education.year}
            onChange={handleChange}
          />
        </div>

      </div>

      <button
        className="primary-btn"
        onClick={addEducation}
      >
        + Add Education
      </button>

      {resumeData.education.length > 0 && (

        <div className="list-container">

          {resumeData.education.map((item, index) => (

            <div
              className="list-card"
              key={index}
            >

              <h4>{item.degree}</h4>

              <p>{item.college}</p>

              <span>{item.year}</span>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Education;