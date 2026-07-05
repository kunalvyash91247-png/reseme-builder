function ClassicTemplate({ resume }) {

    return (

        <div className="resume-template">

            <h1>

                {resume.personalInfo?.name}

            </h1>

            <p>

                {resume.personalInfo?.email}

                |

                {resume.personalInfo?.phone}

            </p>

            <p>

                {resume.personalInfo?.address}

            </p>

            <hr />

            <h2>Summary</h2>

            <p>{resume.summary}</p>

        </div>

    );

}

export default ClassicTemplate;