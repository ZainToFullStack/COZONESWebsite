import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec3.css";

const MissionSection = () => {
    return (
        <section className="cozonevisionandmissionsec3_section">
            {/* Tag */}
            <div className="cozonevisionandmissionsec3_tag">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="cozonevisionandmissionsec3_tagicon"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" />
                </svg>
                <span>Mission</span>
            </div>

            {/* Main Heading */}
            <h2 className="cozonevisionandmissionsec3_heading">
                Connecting Spaces, Empowering Work
            </h2>

            {/* Intro Paragraph */}
            <p className="cozonevisionandmissionsec3_paragraph">
                <b>COZONES</b> mission is to reshape the workspace experience across Pakistan connecting property owners
                with professionals, enabling flexibility for businesses, and fostering collaborative, tech-enabled
                environments that inspire productivity and growth.
            </p>

            {/* Mission Points */}
            <div className="cozonevisionandmissionsec3_grid">

                {/* Connecting Property Owners & Businesses */}
                <div className="cozonevisionandmissionsec3_card">
                    <div className="cozonevisionandmissionsec3_iconcircle teal">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="cozonevisionandmissionsec3_icon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M9 21V3m6 18V3" />
                        </svg>
                    </div>
                    <h3 className="cozonevisionandmissionsec3_cardtitle">
                        Connecting Property Owners & Businesses
                    </h3>
                    <p className="cozonevisionandmissionsec3_cardtext">
                        Build a bridge between workspace owners and professionals seeking modern, flexible offices 
                        turning vacant spaces into thriving business hubs.
                    </p>
                </div>

                {/* Flexible & Cost-Effective Solutions */}
                <div className="cozonevisionandmissionsec3_card">
                    <div className="cozonevisionandmissionsec3_iconcircle orange">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="cozonevisionandmissionsec3_icon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-2.21 0-4 1.79-4 4v4h8v-4c0-2.21-1.79-4-4-4z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 12v6h16v-6" />
                        </svg>
                    </div>
                    <h3 className="cozonevisionandmissionsec3_cardtitle">
                        Flexible & Cost-Effective Solutions
                    </h3>
                    <p className="cozonevisionandmissionsec3_cardtext">
                        Provide affordable workspace options that adapt to the evolving needs of freelancers,
                        startups, and established businesses without long-term commitments.
                    </p>
                </div>

                {/* Fostering Collaboration */}
                <div className="cozonevisionandmissionsec3_card">
                    <div className="cozonevisionandmissionsec3_iconcircle teal">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="cozonevisionandmissionsec3_icon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 12c2.5 0 4.5-2 4.5-4.5S14.5 3 12 3 7.5 5 7.5 7.5 9.5 12 12 12z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 21v-2a4.5 4.5 0 00-4.5-4.5H9a4.5 4.5 0 00-4.5 4.5v2" />
                        </svg>
                    </div>
                    <h3 className="cozonevisionandmissionsec3_cardtitle">
                        Fostering Collaboration & Growth
                    </h3>
                    <p className="cozonevisionandmissionsec3_cardtext">
                        Create vibrant co-working environments that encourage teamwork, creativity, and shared success
                        among entrepreneurs and professionals.
                    </p>
                </div>

                {/* Seamless Digital Experience */}
                <div className="cozonevisionandmissionsec3_card">
                    <div className="cozonevisionandmissionsec3_iconcircle orange">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="cozonevisionandmissionsec3_icon"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h18M3 10h18M3 15h18M3 20h18" />
                        </svg>
                    </div>
                    <h3 className="cozonevisionandmissionsec3_cardtitle">
                        Seamless Digital Workspace Experience
                    </h3>
                    <p className="cozonevisionandmissionsec3_cardtext">
                        Simplify booking, management, and workspace operations through COZONES intuitive app  ensuring
                        a smooth and efficient digital experience.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default MissionSection;
