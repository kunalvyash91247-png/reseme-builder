function ModernTemplate({ resume }) {

    return (

        <div className="resume-template modern">

            <div className="modern-header">

                <h1>

                    {resume.personalInfo?.name}

                </h1>

                <p>

                    {resume.personalInfo?.email}

                </p>

            </div>

            <h2>Professional Summary</h2>

            <p>

                {resume.summary}

            </p>

        </div>

    );

}

export default ModernTemplate;