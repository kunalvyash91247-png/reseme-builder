function ProfessionalTemplate({ resume }) {

    return (

        <div className="resume-template">

            <h1>

                {resume.personalInfo?.name}

            </h1>

            <h3>

                Software Developer

            </h3>

            <hr />

            <p>

                {resume.summary}

            </p>

        </div>

    );

}

export default ProfessionalTemplate;