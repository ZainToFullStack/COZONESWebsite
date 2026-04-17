import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../../style/pages/visionandmission/visionandmissionsec7.css";

const CozoneSearchSec7 = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash) {
            // Wait until content is fully rendered, then scroll smoothly
            setTimeout(() => {
                const element = document.querySelector(location.hash);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }, 300); // slight delay ensures proper scrolling after render
        } else {
            // Scroll to top if there's no hash
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [location]);

    return (
        <section className="cozonesearchsec7_section" id="researchs">
            <div className="cozonesearchsec7_container">
                <h2 className="cozonesearchsec7_heading">
                    Market Scan: What Exists Today
                </h2>
                <p className="cozonesearchsec7_paragraph">
                    Pakistan already has an active coworking and shared workspace market
                    with several established players. Based on our research and industry
                    analysis, here's the current landscape:
                </p>

                <div className="cozonesearchsec7_box">
                    <h3 className="cozonesearchsec7_subheading">Market Size & Supply</h3>
                    <div className="cozonesearchsec7_grid">
                        <ul className="cozonesearchsec7_list">
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>~449</strong> coworking/shared workspace locations
                                    nationwide (May 2025)
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>~9% growth</strong> since 2023 (Smartscraper data)
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>~3 million</strong> active freelancers in Pakistan
                                    (2024)
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>$400M</strong> foreign exchange from freelancing
                                    (FY2024-25)
                                </span>
                            </li>
                        </ul>

                        <ul className="cozonesearchsec7_list">
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>Punjab:</strong> 274 spaces, <strong>Sindh:</strong> 115,{" "}
                                    <strong>Islamabad:</strong> 51
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>PKR 2,000/day</strong> day-pass rates (COLABS, SandBox, etc..)
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>PKR 23,900–30,500/month</strong> Regus shared desks
                                </span>
                            </li>
                            <li>
                                <span className="cozonesearchsec7_check">✓</span>
                                <span>
                                    <strong>6–12 month</strong> minimum contract requirements
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CozoneSearchSec7;
