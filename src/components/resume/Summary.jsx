import "../../css/ResumeBuilder.css";

function Summary({ resumeData, setResumeData }) {

  return (

    <div className="resume-section">

      <h2>Professional Summary</h2>

      <div className="form-group">

        <label>Summary</label>

        <textarea

          rows="7"

          placeholder="Write your professional summary..."

          value={resumeData.summary}

          onChange={(e) => setResumeData({

            ...resumeData,

            summary: e.target.value

          })}

        />

      </div>

    </div>

  );

}

export default Summary;