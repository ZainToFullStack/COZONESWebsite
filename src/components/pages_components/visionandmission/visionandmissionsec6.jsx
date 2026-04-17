import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec6.css";

const FlexibleWorkspace = () => {
    return (
        <div className="cozonevisionandmissionsec6_workspace-section">
            <div className="cozonevisionandmissionsec6_workspace-container">
                {/* Badge */}
                <p className="cozonevisionandmissionsec6_workspace-badge">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="cozonevisionandmissionsec6_icon"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 17l-5-5m0 0l5-5m-5 5h12"
                        />
                    </svg>
                    Market Research & Insights
                </p>

                {/* Heading */}
                <h1 className="cozonevisionandmissionsec6_workspace-heading">
                    Flexible Workspace Sharing in Pakistan <br />
                    <span className="cozonevisionandmissionsec6_highlight">
                        Research & Insights
                    </span>
                </h1>

                {/* Description */}
                <p className="cozonevisionandmissionsec6_workspace-description">
                    Comprehensive analysis of Pakistan's flexible workspace sharing
                    market, current landscape, identified gaps, and opportunities for
                    growth.
                </p>

                {/* Info Box */}
                <div className="cozonevisionandmissionsec6_info-box">
                    <div className="cozonevisionandmissionsec6_info-card">
                        <h2>3M</h2>
                        <p>Active freelancers in Pakistan (2024)</p>
                    </div>

                    <div className="cozonevisionandmissionsec6_info-card">
                        <h2>449</h2>
                        <p>Approximate coworking locations (May 2025)</p>
                    </div>

                    {/* <div className="cozonevisionandmissionsec6_info-card">
            <h2>$50M+</h2>
            <p>Estimated market opportunity</p>
          </div> */}
                </div>
            </div>
        </div>
    );
};

export default FlexibleWorkspace;
