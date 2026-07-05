import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
    createResume,
    getResume,
    updateResume,
} from "../services/resumeService";

import "../css/ResumeBuilder.css";

import PersonalInfo from "../components/resume/PersonalInfo";
import Summary from "../components/resume/Summary";
import Education from "../components/resume/Education";
import Skills from "../components/resume/Skills";
import Projects from "../components/resume/Projects";
import Experience from "../components/resume/Experience";
import Certifications from "../components/resume/Certifications";

function ResumeBuilder() {

    const navigate = useNavigate();

    // =====================================
    // Initial State
    // =====================================

    const initialState = {

        personalInfo: {

            photo: null,

            preview: "",

            name: "",

            email: "",

            phone: "",

            address: "",

        },

        summary: "",

        education: [],

        skills: [],

        projects: [],

        experience: [],

        certifications: [],

    };

    // =====================================
    // States
    // =====================================

    const [resumeData, setResumeData] =
        useState(initialState);

    const [isEdit, setIsEdit] =
        useState(false);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    // =====================================
    // Load Resume
    // =====================================

    useEffect(() => {

        fetchResume();

    }, []);

    // =====================================
    // Fetch Resume
    // =====================================

    const fetchResume = async () => {

        try {

            const response =
                await getResume();

            if (response.data.success) {

                const resume =
                    response.data.data;

                setResumeData({

                    ...resume,

                    personalInfo: {

                        ...resume.personalInfo,

                        photo: null,

                        preview:
                            resume.personalInfo?.photo || "",

                    },

                });

                setIsEdit(true);

            }

        }

        catch (error) {

            console.log("No Resume Found");

        }

        finally {

            setLoading(false);

        }

    };

    // =====================================
    // Save / Update Resume
    // =====================================

    const handleSaveResume = async () => {

        // ===============================
        // Validation
        // ===============================

        if (!resumeData.personalInfo.name.trim()) {
            return alert("Please enter your full name.");
        }

        if (!resumeData.personalInfo.email.trim()) {
            return alert("Please enter your email.");
        }

        if (!resumeData.personalInfo.phone.trim()) {
            return alert("Please enter your phone number.");
        }

        if (!resumeData.summary.trim()) {
            return alert("Please enter your professional summary.");
        }

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(resumeData.personalInfo.email)) {
            return alert("Please enter a valid email.");
        }

        const phoneRegex =
            /^[0-9]{10}$/;

        if (!phoneRegex.test(resumeData.personalInfo.phone)) {
            return alert("Phone number must contain exactly 10 digits.");
        }

        // ===============================
        // Create FormData
        // ===============================

        const formData = new FormData();

        formData.append(

            "personalInfo",

            JSON.stringify({

                name: resumeData.personalInfo.name,

                email: resumeData.personalInfo.email,

                phone: resumeData.personalInfo.phone,

                address: resumeData.personalInfo.address,

            })

        );

        formData.append(

            "summary",

            resumeData.summary

        );

        formData.append(

            "education",

            JSON.stringify(resumeData.education)

        );

        formData.append(

            "skills",

            JSON.stringify(resumeData.skills)

        );

        formData.append(

            "projects",

            JSON.stringify(resumeData.projects)

        );

        formData.append(

            "experience",

            JSON.stringify(resumeData.experience)

        );

        formData.append(

            "certifications",

            JSON.stringify(resumeData.certifications)

        );

        // ===============================
        // Upload Photo
        // ===============================

        if (resumeData.personalInfo.photo) {

            formData.append(

                "photo",

                resumeData.personalInfo.photo

            );

        }

        // ===============================
        // Save / Update API
        // ===============================

        try {

            setSaving(true);

            let response;

            if (isEdit) {

                response = await updateResume(formData);

            }

            else {

                response = await createResume(formData);

            }

            alert(response.data.message);

            setIsEdit(true);

        }

        catch (error) {

            console.log(error);

            alert(

                error.response?.data?.message ||

                "Something went wrong."

            );

        }

        finally {

            setSaving(false);

        }

    };

    // =====================================
    // Preview Resume
    // =====================================

    const handlePreview = () => {

        if (!isEdit) {

            return alert(
                "Please save your resume before preview."
            );

        }

        navigate("/my-resume");

    };

    // =====================================
    // Reset Resume Form
    // =====================================

    const handleReset = () => {

        const confirmReset = window.confirm(

            "Are you sure you want to clear all fields?"

        );

        if (!confirmReset) return;

        setResumeData(
            JSON.parse(JSON.stringify(initialState))
        );

        setIsEdit(false);

    };

    // =====================================
    // Back To Dashboard
    // =====================================

    const handleBack = () => {

        navigate("/dashboard");

    };

    // =====================================
    // Loading Screen
    // =====================================

    if (loading) {

        return (

            <div className="resume-page">

                <div className="resume-container">

                    <div
                        style={{
                            textAlign: "center",
                            padding: "70px 20px",
                        }}
                    >

                        <h2>

                            Loading Resume...

                        </h2>

                        <p>

                            Please wait while we fetch your resume.

                        </p>

                    </div>

                </div>

            </div>

        );

    }

    // =====================================
    // Start UI
    // =====================================

    return (

        <div className="resume-page">

            <div className="resume-container">

                {/* Header */}

                <div className="resume-header">

                    <div className="resume-left">

                        <h1>

                            Resume Builder

                        </h1>

                        <p>

                            Create Your ATS Friendly Resume

                        </p>

                    </div>

                    <div className="resume-right">

                        <button
                            className="secondary-btn"
                            onClick={handlePreview}
                        >

                            Preview

                        </button>

                        <button
                            className="secondary-btn"
                            onClick={handleReset}
                        >

                            Reset

                        </button>

                    </div>

                </div>
                {/* ==========================
                    Personal Information
                ========================== */}

                <PersonalInfo
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Summary
                ========================== */}

                <Summary
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Education
                ========================== */}

                <Education
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Skills
                ========================== */}

                <Skills
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Projects
                ========================== */}

                <Projects
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Experience
                ========================== */}

                <Experience
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Certifications
                ========================== */}

                <Certifications
                    resumeData={resumeData}
                    setResumeData={setResumeData}
                />

                {/* ==========================
                    Bottom Action Buttons
                ========================== */}

                <div className="save-area">

                    <button
                        className="secondary-btn"
                        onClick={handleBack}
                    >
                        Back
                    </button>

                    <button
                        className="primary-btn"
                        onClick={handleSaveResume}
                        disabled={saving}
                    >
                        {saving
                            ? "Saving..."
                            : isEdit
                                ? "Update Resume"
                                : "Save Resume"}
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ResumeBuilder;