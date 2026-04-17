import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec2.css";

const CozoneVisionAndMissionSec2 = () => {
    return (
        <section className="cozonevisionandmissionsec2_section">
            {/* Left content */}
            <div className="cozonevisionandmissionsec2_left">
                <span className="cozonevisionandmissionsec2_tag">
                    <svg
                        className="cozonevisionandmissionsec2_tagicon"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4l3 3" />
                    </svg>
                    Our Vision
                </span>

                <h2 className="cozonevisionandmissionsec2_heading">
                    Empowering Pakistan’s Workforce Through Smarter Workspaces
                </h2>

                <p className="cozonevisionandmissionsec2_paragraph">
                    <b>COZONES</b> aims to revolutionize flexible workspaces by providing an accessible, efficient, and dynamic co-working solution that empowers businesses, freelancers, and entrepreneurs across Pakistan driving collaboration, productivity and growth.
                </p>

                <div className="cozonevisionandmissionsec2_grid">
                    <div className="cozonevisionandmissionsec2_item">
                        <div className="cozonevisionandmissionsec2_iconcircle">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonevisionandmissionsec2_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        Make workspaces accessible and flexible
                    </div>

                    <div className="cozonevisionandmissionsec2_item">
                        <div className="cozonevisionandmissionsec2_iconcircle">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonevisionandmissionsec2_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        Empower freelancers, startups, and businesses
                    </div>

                    <div className="cozonevisionandmissionsec2_item">
                        <div className="cozonevisionandmissionsec2_iconcircle">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonevisionandmissionsec2_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        Promote collaboration and productivity
                    </div>

                    <div className="cozonevisionandmissionsec2_item">
                        <div className="cozonevisionandmissionsec2_iconcircle">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonevisionandmissionsec2_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="3"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        Drive sustainable growth across Pakistan
                    </div>
                </div>
            </div>

            {/* Right Image */}
            <div className="cozonevisionandmissionsec2_right">
                <img
                    src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Office workspace"
                    className="cozonevisionandmissionsec2_image"
                />
            </div>
        </section>
    );
};

export default CozoneVisionAndMissionSec2;
