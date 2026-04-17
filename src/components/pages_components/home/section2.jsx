import React from "react";
import "../../style/pages/home/section2.css";

const HowDeskShare = () => {
    return (
        <section className="cozonesection2_container">
            {/* Heading */}
            <h2 className="cozonesection2_heading">
                How CO<b>ZONES</b> Works
            </h2>
            <p className="cozonesection2_subtext"></p>

            {/* Cards Container */}
            <div className="cozonesection2_cards">
                {/* Card 1 */}
                <div className="cozonesection2_card">
                    <div className="cozonesection2_icon cozonesection2_bg-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" className="cozonesection2_icon_svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                    </div>
                    <h3 className="cozonesection2_card_title">Connect & List</h3>
                    <p className="cozonesection2_card_desc">
                        Companies list their unused office space on our{" "}
                        <a href="https://staging.co-zones.oioi.biz/" target="_blank" rel="noopener noreferrer">
                            <b>Virtual Platform</b>
                        </a>. Freelancers browse available workspaces in their city.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="cozonesection2_card">
                    <div className="cozonesection2_icon cozonesection2_bg-orange">
                        <svg xmlns="http://www.w3.org/2000/svg" className="cozonesection2_icon_svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 2v4M8 2v4M3 10h18" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l2 2 4-4" />
                        </svg>
                    </div>
                    <h3 className="cozonesection2_card_title">Book & Pay</h3>
                    <p className="cozonesection2_card_desc">
                        Book your workspace online in minutes with safe and secure payment options.
                        Choose to book for an hour, a day, a week, or a month — no long contracts needed.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="cozonesection2_card">
                    <div className="cozonesection2_icon cozonesection2_bg-blue">
                        <svg xmlns="http://www.w3.org/2000/svg" className="cozonesection2_icon_svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15l-4-4 4-4m6 8l4-4-4-4" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 12l3 3m0-6l-3 3" />
                        </svg>
                    </div>
                    <h3 className="cozonesection2_card_title">Work & Earn</h3>
                    <p className="cozonesection2_card_desc">
                        Use professional workspaces anywhere in Pakistan, or earn money by renting out your extra office space.
                        It’s a benefit for both space owners and freelancers.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default HowDeskShare;
