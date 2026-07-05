function MinimalTemplate({ resume }) {

    return (

        <div className="resume-template">

            <h2>

                {resume.personalInfo?.name}

            </h2>

            <p>

                {resume.summary}

            </p>

        </div>

    );

}

export default MinimalTemplate;