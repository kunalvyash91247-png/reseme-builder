import { useState } from "react";
import "../../css/ResumeBuilder.css";

function Skills({ resumeData, setResumeData }) {

  const [skill, setSkill] = useState("");

  const addSkill = () => {

    if (!skill.trim()) {
      alert("Enter Skill");
      return;
    }

    setResumeData({
      ...resumeData,
      skills: [...resumeData.skills, skill],
    });

    setSkill("");

  };

  return (

    <div className="resume-section">

      <h2>Skills</h2>

      <div className="skill-row">

        <input
          type="text"
          placeholder="Enter Skill"
          value={skill}
          onChange={(e)=>setSkill(e.target.value)}
        />

        <button
          className="primary-btn"
          onClick={addSkill}
        >
          Add
        </button>

      </div>

      {resumeData.skills.length>0 && (

        <div className="skill-container">

          {resumeData.skills.map((item,index)=>(

            <span
              key={index}
              className="skill-chip"
            >
              {item}
            </span>

          ))}

        </div>

      )}

    </div>

  );

}

export default Skills;