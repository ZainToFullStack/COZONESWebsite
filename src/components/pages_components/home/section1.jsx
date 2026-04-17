import React from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import "../../style/pages/home/section1.css";

const CoZoneSection1 = () => {
    return (
        <section className="cozone_sec1_container">
            {/* Left content */}
            <div className="cozone_sec1_left">
                {/* Badge */}
                <div className="cozone_sec1_badge">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="cozone_sec1_icon"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 12c0 3.315-2.685 6-6 6s-6-2.685-6-6 6-12 6-12 6 8.685 6 12z"
                        />
                    </svg>
                    Virtual Platform - All Pakistan
                </div>

                {/* Headline */}
                <h1 className="cozone_sec1_heading">
                    Pakistan's Leading <br />
                    <span>Coworking & Flexible Workspace</span> Sharing Platform
                </h1>

                {/* Description */}
                <p className="cozone_sec1_desc">
                    <b>
                        <a href="https://staging.co-zones.oioi.biz/" target="_blank" rel="noreferrer">
                            COZONES
                        </a>
                    </b>{" "}
                    is Pakistan’s leading coworking and flexible workspace platform, connecting companies with freelancers, startups, and remote teams nationwide.
                    Find modern and affordable coworking spaces in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and Gujranwala — all in one place.
                </p>

                {/* Buttons */}
                <div className="cozone_sec1_btns">
                    {/* ✅ Use Link instead of button */}
                    <Link to="/vision&mission" className="cozone_sec1_btn_orange">
                        About Us
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="cozone_sec1_arrow"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>

                    <Link to="/survey" className="cozone_sec1_btn_white">
                        Learn More
                    </Link>
                </div>

                {/* Footer info */}
                <div className="cozone_sec1_footer">
                    <div className="cozone_sec1_footer_item">
                        <svg
                            className="cozone_sec1_star"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.974a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.46a1 1 0 00-.364 1.118l1.287 3.973c.3.922-.755 1.688-1.54 1.118l-3.39-2.46a1 1 0 00-1.175 0l-3.39 2.46c-.785.57-1.838-.196-1.539-1.118l1.286-3.973a1 1 0 00-.364-1.118L2.045 9.4c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.974z" />
                        </svg>
                        200+ interested users
                    </div>
                    <div className="cozone_sec1_footer_item">
                        <svg
                            className="cozone_sec1_check"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Secure platform
                    </div>
                </div>
            </div>

            {/* Right image */}
            <div className="cozone_sec1_right">
                <img
                    src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
                    alt="Coworking Office"
                    className="cozone_sec1_img"
                />
                <div className="cozone_sec1_card">
                    <p className="cozone_sec1_card_value">85%</p>
                    <p className="cozone_sec1_card_text">Office Space Underutilized</p>
                </div>
            </div>
        </section>
    );
};

export default CoZoneSection1;
