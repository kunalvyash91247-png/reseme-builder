import { useState } from "react";
import "../../css/ResumeBuilder.css";

function Experience({ resumeData, setResumeData }) {

  const [experience, setExperience] = useState({
    company: "",
    role: "",
    duration: "",
    description: "",
  });

  const handleChange = (e) => {

    setExperience({
      ...experience,
      [e.target.name]: e.target.value,
    });

  };

  const addExperience = () => {

    if (
      !experience.company ||
      !experience.role ||
      !experience.duration
    ) {
      alert("Fill all fields");
      return;
    }

    setResumeData({

      ...resumeData,

      experience: [
        ...resumeData.experience,
        experience
      ]

    });

    setExperience({
      company: "",
      role: "",
      duration: "",
      description: "",
    });

  };

  return (

    <div className="resume-section">

      <h2>Experience</h2>

      <div className="form-grid">

        <div className="form-group">

          <label>Company</label>

          <input
            type="text"
            name="company"
            value={experience.company}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Role</label>

          <input
            type="text"
            name="role"
            value={experience.role}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Duration</label>

          <input
            type="text"
            name="duration"
            value={experience.duration}
            onChange={handleChange}
          />

        </div>

      </div>

      <div className="form-group">

        <label>Description</label>

        <textarea
          rows="4"
          name="description"
          value={experience.description}
          onChange={handleChange}
        />

      </div>

      <button
        className="primary-btn"
        onClick={addExperience}
      >
        + Add Experience
      </button>

      {resumeData.experience.length > 0 && (

        <div className="list-container">

          {resumeData.experience.map((item, index) => (

            <div
              className="list-card"
              key={index}
            >

              <h4>{item.company}</h4>

              <p>{item.role}</p>

              <p>{item.duration}</p>

              <p>{item.description}</p>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Experience;