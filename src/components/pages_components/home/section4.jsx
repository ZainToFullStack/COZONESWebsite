import React from "react";
import "../../style/pages/home/section4.css";

const CozoneVisionMissionSection = () => {
    const data = [
        {
            title: "Empowering Modern Work",
            desc: "We create opportunities for professionals, freelancers, and businesses to work smarter in flexible environments.",
            color: "bg-blue",
        },
        {
            title: "Accessible Workspaces Nationwide",
            desc: "By connecting existing offices, we make productive spaces available across all regions of Pakistan.",
            color: "bg-orange",
        },
        {
            title: "Driving Collaboration & Innovation",
            desc: "Our platform encourages teamwork, creativity, and community growth within shared workspaces.",
            color: "bg-blue",
        },
        {
            title: "Sustainable Future of Work",
            desc: "We aim to optimize existing infrastructure—reducing costs, waste, and barriers to opportunity.",
            color: "bg-orange",
        },
    ];

    return (
        <section className="cozonesection4_container">
            <h2 className="cozonesection4_heading">Shaping the Future of Work in Pakistan</h2>
            <p className="cozonesection4_text">
                COZONES envisions a connected Pakistan where workspaces are <b>accessible, efficient, </b>
                and <b>empowering for everyone</b>—from freelancers to enterprises.
                Our mission is to redefine flexible working by using existing infrastructure
                to drive <b>collaboration, productivity,</b> and <b>growth</b> across all cities.
            </p>

            <div className="cozonesection4_grid">
                {data.map((item, index) => (
                    <div className="cozonesection4_card" key={index}>
                        <div className={`cozonesection4_icon ${item.color}`}>
                            <svg
                                className="cozonesection4_svg"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M20 6L9 17l-5-5"></path>
                            </svg>
                        </div>
                        <div>
                            <h3 className="cozonesection4_title">{item.title}</h3>
                            <p className="cozonesection4_desc">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CozoneVisionMissionSection;
