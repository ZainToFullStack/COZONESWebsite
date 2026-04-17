import React from "react";
import "../../style/pages/services/itservicessec2.css";
import itservices from "../../data/itarraydata.js";
import { Link } from "react-router-dom";
import AiNews from "./cozonesainews.jsx";


const ItServicesSec2 = () => {
    return (
        <section className="itservicessec2_section">
            <p className="itservicessec2_subheading">
                <span>↪</span> IT & DIGITAL SERVICES <span>↩</span>
            </p>

            <h2 className="itservicessec2_heading">
                Empowering Brands With <br /> Technology & Creativity
            </h2>

            <div className="itservicessec2_cards_container">
                {itservices.map((service) => (
                    <article key={service.id} className="itservicessec2_card">
                        <div className="itservicessec2_image_outer">
                            <div className="itservicessec2_image_container">
                                <img
                                    src={service.img}
                                    alt={service.title}
                                    className="itservicessec2_image"
                                />
                            </div>
                        </div>

                        <div className="itservicessec2_card_content">
                            <h3 className="itservicessec2_card_title">{service.title}</h3>
                            <p className="itservicessec2_card_text">{service.text}</p>
                            <div className="itservicessec2_card_button">
                                <Link to="/survey" className="itservicessec2_button_link">
                                    Get a Quote
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* ✅ AI News Section below the cards */}
            <div className="ai-news-wrapper">
                <AiNews />
            </div>
        </section>
    );
};

export default ItServicesSec2;
