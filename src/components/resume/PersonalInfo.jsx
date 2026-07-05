import "../../css/ResumeBuilder.css";

function PersonalInfo({ resumeData, setResumeData }) {

  const handleChange = (e) => {

    setResumeData({

      ...resumeData,

      personalInfo: {

        ...resumeData.personalInfo,

        [e.target.name]: e.target.value

      }

    });

  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setResumeData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        photo: file,
        preview: URL.createObjectURL(file),
      },
    }));
  };

  return (

    <div className="resume-section">

      <h2>Personal Information</h2>

      <div className="form-grid">
        <div className="form-group full-width">

          <label>Profile Photo</label>

          <input

            type="file"

            accept="image/*"

            onChange={handlePhotoChange}

          />

          {
            resumeData.personalInfo.preview && (

              <img
                src={
                  resumeData.personalInfo.preview.startsWith("blob:")
                    ? resumeData.personalInfo.preview
                    : `http://localhost:5000${resumeData.personalInfo.preview}`
                }
                alt="Preview"
                className="profile-preview"
              />

            )
          }

        </div>

        <div className="form-group">

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter Full Name"
            value={resumeData.personalInfo.name}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={resumeData.personalInfo.email}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Phone</label>

          <input
            type="text"
            name="phone"
            placeholder="Enter Phone"
            value={resumeData.personalInfo.phone}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Address</label>

          <input
            type="text"
            name="address"
            placeholder="Enter Address"
            value={resumeData.personalInfo.address}
            onChange={handleChange}
          />

        </div>

      </div>

    </div>

  );

}

export default PersonalInfo;