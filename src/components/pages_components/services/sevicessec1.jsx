import React from "react";
import "../../style/pages/services/cozonservicessec1.css";

const CozoneServicesSec1 = () => {
    return (
        <section className="cozoneservicessec1_section">
            <div className="cozoneservicessec1_overlay"></div>

            <div className="cozoneservicessec1_content">
                <h1 className="cozoneservicessec1_title">Services</h1>

                <nav className="cozoneservicessec1_breadcrumb">
                    <a href="#" className="cozoneservicessec1_link">
                        Home
                    </a>
                    <span>/</span>
                    <a href="#" className="cozoneservicessec1_link_active">
                        Our Services
                    </a>
                </nav>
            </div>

            <div className="cozoneservicessec1_orange_circle"></div>
        </section>
    );
};

export default CozoneServicesSec1;
