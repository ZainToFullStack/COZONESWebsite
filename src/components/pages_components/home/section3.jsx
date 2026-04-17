import React from "react";
import "../../style/pages/home/section3.css";

const ConnectingWorkspaces = () => {
    return (
        <section className="cozonesection3_container">
            {/* Heading */}
            <h2 className="cozonesection3_heading">
                Connecting Workspaces Across Pakistan
            </h2>

            {/* Subheading */}
            <p className="cozonesection3_subtext">
                From big cities to growing towns, <b>COZONES</b> is creating a network of shared
                workspaces so professionals can work anywhere in Pakistan with ease.
            </p>

            {/* Cards Container */}
            <div className="cozonesection3_cards">
                {/* Card 1 */}
                <div className="cozonesection3_card cozonesection3_bg-teal">
                    <div className="cozonesection3_icon_wrapper">
                        <div className="cozonesection3_icon_bg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonesection3_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 21v-2a4 4 0 014-4h10a4 4 0 014 4v2M3 21h18M8 21V9m4 12V5m4 16V7"
                                />
                            </svg>
                        </div>
                    </div>
                    <h3 className="cozonesection3_card_title">Major Cities</h3>
                    <p className="cozonesection3_card_city">
                        Karachi, Lahore, Islamabad, Rawalpindi
                    </p>
                    <p className="cozonesection3_card_desc">
                        Work with top companies and join professional communities in
                        Pakistan’s biggest business cities.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="cozonesection3_card cozonesection3_bg-orange">
                    <div className="cozonesection3_icon_wrapper">
                        <div className="cozonesection3_icon_bg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonesection3_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M11 3v12m-4-4v4m8-8v8m-8 4h12"
                                />
                            </svg>
                        </div>
                    </div>
                    <h3 className="cozonesection3_card_title">Business Hubs</h3>
                    <p className="cozonesection3_card_city">
                        Faisalabad, Multan, Peshawar, Quetta
                    </p>
                    <p className="cozonesection3_card_desc">
                        These cities are quickly growing and becoming new business centers,
                        and CoZone is helping professionals find quality workspaces here.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="cozonesection3_card cozonesection3_bg-green">
                    <div className="cozonesection3_icon_wrapper">
                        <div className="cozonesection3_icon_bg">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="cozonesection3_icon"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M12 11c1.104 0 2-.895 2-2s-.896-2-2-2-2 .895-2 2 .896 2 2 2zm0 9c-4 0-8-4-8-8a8 8 0 0116 0c0 4-4 8-8 8z"
                                />
                            </svg>
                        </div>
                    </div>
                    <h3 className="cozonesection3_card_title">Small Cities & Towns</h3>
                    <p className="cozonesection3_card_city">
                        Sialkot, Gujranwala, Hyderabad, Sukkur
                    </p>
                    <p className="cozonesection3_card_desc">
                        Bringing coworking opportunities to smaller cities so that every
                        professional can access modern workspace facilities near them.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ConnectingWorkspaces;
