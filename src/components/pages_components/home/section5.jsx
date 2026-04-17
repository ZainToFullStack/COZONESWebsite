import React from "react";
import "../../style/pages/home/section5.css";
import { useNavigate } from "react-router-dom"
const LaunchNotification = () => {

    const nevigate = useNavigate()
    const redirection = () => {
        nevigate("/survey")
    }
    const redirectiontotop = () => {

        window.scrollTo({
            top: 0, behavior: "smooth",

        })  
    }

    return (
        <section className="cozone_section5_main">
            <div className="cozone_section5_container">
                <h2 className="cozone_section5_heading">
                    Be the First to Know When We Launch
                </h2>
                <p className="cozone_section5_text">
                    Help us build the perfect workspace sharing platform for Pakistan
                </p>
                <div className="cozone_section5_buttons">
                    <button onClick={redirection} className="cozone_section5_survey_btn" >Contact Us</button>
                    <button onClick={redirectiontotop} className="cozone_section5_back_btn" >Back to Top</button>
                </div>
                <hr className="cozone_section5_divider" />
            </div>
        </section>
    );
};

export default LaunchNotification;
