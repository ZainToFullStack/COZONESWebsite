import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec4.css";

const ValuesSection = () => {
    const values = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M17 7h-1V6a5 5 0 0 0-10 0v1H5a1 1 0 0 0-1 1v5h14V8a1 1 0 0 0-1-1zm-7-1a3 3 0 0 1 6 0v1H10zM5 14v1h14v-1H5zm10 3H9v2h6v-2z" />
                </svg>
            ),
            title: "Trust & Transparency",
            desc: "Building a platform where all users feel secure and informed about every transaction.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M9 21h6v-2H9v2zm0-3h6l-1-7H10l-1 7zm4-10a2 2 0 0 1-4 0c0-1.11.89-2 2-2s2 .89 2 2zm-4-3v1h4v-1H9z" />
                </svg>
            ),
            title: "Innovation",
            desc: "Continuously improving our platform to meet the evolving needs of Pakistan’s workforce.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2zm5 14h-4v4a8.025 8.025 0 0 0 4-4zm-10 0a8.025 8.025 0 0 0 4 4v-4H7zm0-4h10a8.02 8.02 0 0 0-3-6.9V8H7v-2.9A8.02 8.02 0 0 0 4 12z" />
                </svg>
            ),
            title: "Sustainability",
            desc: "Creating solutions that benefit both the economy and the environment through resource sharing.",
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path d="M16 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-8 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-3 7v-1a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1H5zm12-12a4.978 4.978 0 0 0-3.18 1.07L14 8l-3 .28a4.978 4.978 0 0 0-3.18-1.28A3 3 0 0 0 5 11v1h14v-1a3 3 0 0 0-4-2.8z" />
                </svg>
            ),
            title: "Accessibility",
            desc: "Making professional workspaces accessible to everyone, regardless of budget or background.",
        },
    ];

    return (
        <section className="cozonevisionandmissionsec4_section">
            <div className="cozonevisionandmissionsec4_tag">
                <svg
                    className="cozonevisionandmissionsec4_tagicon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 1.01 4.5 2.09C13.09 4.01 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                Our Values
            </div>

            <h2 className="cozonevisionandmissionsec4_heading">What Drives Us Forward</h2>
            <p className="cozonevisionandmissionsec4_paragraph">
                Our core values guide every decision we make and every feature we build.
            </p>

            <div className="cozonevisionandmissionsec4_grid">
                {values.map((val, index) => (
                    <div className="cozonevisionandmissionsec4_card" key={index}>
                        <div className="cozonevisionandmissionsec4_iconcircle">{val.icon}</div>
                        <h3 className="cozonevisionandmissionsec4_title">{val.title}</h3>
                        <p className="cozonevisionandmissionsec4_text">{val.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ValuesSection;
