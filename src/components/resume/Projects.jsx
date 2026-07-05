import { useState } from "react";
import "../../css/ResumeBuilder.css";

function Projects({ resumeData, setResumeData }) {

  const [project, setProject] = useState({
    title: "",
    description: "",
    github: "",
  });

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value,
    });
  };

  const addProject = () => {

    if (!project.title || !project.description) {
      alert("Fill all required fields");
      return;
    }

    setResumeData({
      ...resumeData,
      projects: [...resumeData.projects, project],
    });

    setProject({
      title: "",
      description: "",
      github: "",
    });

  };

  return (

    <div className="resume-section">

      <h2>Projects</h2>

      <div className="form-group">

        <label>Project Title</label>

        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={project.title}
          onChange={handleChange}
        />

      </div>

      <div className="form-group">

        <label>Description</label>

        <textarea
          rows="4"
          name="description"
          placeholder="Project Description"
          value={project.description}
          onChange={handleChange}
        />

      </div>

      <div className="form-group">

        <label>GitHub Link</label>

        <input
          type="text"
          name="github"
          placeholder="GitHub URL"
          value={project.github}
          onChange={handleChange}
        />

      </div>

      <button
        className="primary-btn"
        onClick={addProject}
      >
        + Add Project
      </button>

      {resumeData.projects.length > 0 && (

        <div className="list-container">

          {resumeData.projects.map((item, index) => (

            <div
              key={index}
              className="list-card"
            >

              <h4>{item.title}</h4>

              <p>{item.description}</p>

              <a
                href={item.github}
                target="_blank"
                rel="noreferrer"
              >
                {item.github}
              </a>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Projects;