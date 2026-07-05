import html2pdf from "html2pdf.js";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getResume,
  deleteResume,
} from "../services/resumeService";

import "../css/ResumeBuilder.css";

function MyResume() {

  const navigate = useNavigate();

  const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(true);

  const resumeRef = useRef(null);

  const actionRef = useRef(null);

  useEffect(() => {

    fetchResume();

  }, []);

  // =====================================
  // Fetch Resume
  // =====================================

  const fetchResume = async () => {

    try {

      const response = await getResume();

      if (response.data.success) {

        setResume(response.data.data);

      }

    } catch (error) {

      console.log(error);

      alert("Resume not found");

      navigate("/resume");

    } finally {

      setLoading(false);

    }

  };

  // =====================================
  // Edit Resume
  // =====================================

  const handleEdit = () => {

    navigate("/resume");

  };

  // =====================================
  // Delete Resume
  // =====================================

  const handleDelete = async () => {

    const confirmDelete = window.confirm(

      "Are you sure you want to delete your resume?"

    );

    if (!confirmDelete) return;

    try {

      const response = await deleteResume();

      alert(response.data.message);

      navigate("/dashboard", {

        replace: true,

      });

    } catch (error) {

      console.log(error);

      alert(

        error.response?.data?.message ||

        "Unable to delete resume."

      );

    }

  };

  // =====================================
  // Download PDF
  // =====================================

  const handleDownloadPDF = async () => {

    if (!resumeRef.current) return;

    if (actionRef.current) {

      actionRef.current.style.display = "none";

    }

    const options = {

      margin: 0.5,

      filename: `${resume.personalInfo?.name || "Resume"}.pdf`,

      image: {

        type: "jpeg",

        quality: 1,

      },

      html2canvas: {

        scale: 2,

      },

      jsPDF: {

        unit: "in",

        format: "a4",

        orientation: "portrait",

      },

    };

    await html2pdf()

      .set(options)

      .from(resumeRef.current)

      .save();

    if (actionRef.current) {

      actionRef.current.style.display = "flex";

    }

  };

  // =====================================
  // Loading Screen
  // =====================================

  if (loading) {

    return (

      <div className="resume-page">

        <div className="resume-container">

          <h2 style={{ textAlign: "center" }}>

            Loading Resume...

          </h2>

        </div>

      </div>

    );

  }

  // =====================================
  // UI
  // =====================================

  return (

    <div className="resume-page">

      <div

        className="resume-container"

        ref={resumeRef}

      >

        <div className="resume-header">

          <div className="resume-left">

            <h1>Resume Preview</h1>

            <p>Professional ATS Friendly Resume</p>

          </div>

          <div className="resume-right">

            <button

              className="secondary-btn"

              onClick={() => navigate("/dashboard")}

            >

              Dashboard

            </button>

          </div>

        </div>

        <div className="resume-section">

          {resume.personalInfo?.photo && (
            <img
              src={`http://localhost:5000${resume.personalInfo.photo}`}
              alt="Profile"
              className="profile-preview"
              style={{
                width: "140px",
                height: "140px",
                borderRadius: "50%",
                objectFit: "cover",
                marginBottom: "20px",
                border: "3px solid #4f46e5",
              }}
            />
          )}

          <h1>{resume.personalInfo?.name}</h1>

          <p>
            {resume.personalInfo?.email} {" | "}
            {resume.personalInfo?.phone}
          </p>

          <p>{resume.personalInfo?.address}</p>

        </div>


        {/* Summary */}

        <div className="resume-section">

          <h2>Professional Summary</h2>

          <p>{resume.summary}</p>

        </div>

        {/* ==========================
            Education
        ========================== */}

        <div className="resume-section">

          <h2>🎓 Education</h2>

          {

            resume.education?.length > 0 ?

              resume.education.map((item, index) => (

                <div
                  key={index}
                  className="list-card"
                >

                  <h4>{item.degree}</h4>

                  <p>{item.college}</p>

                  <span>{item.year}</span>

                </div>

              ))

              :

              <p>No Education Added</p>

          }

        </div>

        {/* ==========================
            Skills
        ========================== */}

        <div className="resume-section">

          <h2>💻 Skills</h2>

          <div className="skill-container">

            {

              resume.skills?.length > 0 ?

                resume.skills.map((skill, index) => (

                  <span
                    key={index}
                    className="skill-chip"
                  >

                    {skill}

                  </span>

                ))

                :

                <p>No Skills Added</p>

            }

          </div>

        </div>

        {/* ==========================
            Projects
        ========================== */}

        <div className="resume-section">

          <h2>🚀 Projects</h2>

          {

            resume.projects?.length > 0 ?

              resume.projects.map((item, index) => (

                <div
                  key={index}
                  className="list-card"
                >

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  {

                    item.github && (

                      <a

                        href={item.github}

                        target="_blank"

                        rel="noreferrer"

                      >

                        {item.github}

                      </a>

                    )

                  }

                </div>

              ))

              :

              <p>No Projects Added</p>

          }

        </div>

        {/* ==========================
            Experience
        ========================== */}

        <div className="resume-section">

          <h2>💼 Experience</h2>

          {

            resume.experience?.length > 0 ?

              resume.experience.map((item, index) => (

                <div
                  key={index}
                  className="list-card"
                >

                  <h4>{item.company}</h4>

                  <p>

                    <strong>Role :</strong> {item.role}

                  </p>

                  <p>

                    <strong>Duration :</strong> {item.duration}

                  </p>

                  {

                    item.description && (

                      <p>

                        {item.description}

                      </p>

                    )

                  }

                </div>

              ))

              :

              <p>No Experience Added</p>

          }

        </div>

        {/* ==========================
            Certifications
        ========================== */}

        <div className="resume-section">

          <h2>🏆 Certifications</h2>

          <div className="skill-container">

            {

              resume.certifications?.length > 0 ?

                resume.certifications.map((item, index) => (

                  <span
                    key={index}
                    className="skill-chip"
                  >

                    🏆 {item}

                  </span>

                ))

                :

                <p>No Certifications Added</p>

            }

          </div>

        </div>

        {/* ==========================
            Action Buttons
        ========================== */}

        <div

          className="save-area"

          ref={actionRef}

        >

          <button

            className="secondary-btn"

            onClick={handleDelete}

          >

            Delete Resume

          </button>

          <button

            className="secondary-btn"

            onClick={handleDownloadPDF}

          >

            Download PDF

          </button>

          <button

            className="secondary-btn"

            onClick={() => window.print()}

          >

            Print

          </button>

          <button

            className="primary-btn"

            onClick={handleEdit}

          >

            Edit Resume

          </button>

        </div>

      </div>

    </div>

  );

}

export default MyResume;