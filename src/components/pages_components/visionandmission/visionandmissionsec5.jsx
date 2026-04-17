import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec5.css";

const ImpactGoals = () => {
    return (
        <section className="cozonevisionandmissionsec5_section">
            <div className="cozonevisionandmissionsec5_container">
                {/* Heading */}
                <h2 className="cozonevisionandmissionsec5_heading">Our Impact Goals</h2>
                <p className="cozonevisionandmissionsec5_subheading">
                    Measurable targets that drive our mission forward
                </p>

                {/* Goals Grid */}
                <div className="cozonevisionandmissionsec5_grid">
                    {/* Goal 1 */}
                    <div className="cozonevisionandmissionsec5_goal">
                        <h3 className="cozonevisionandmissionsec5_number">1,000+</h3>
                        <p className="cozonevisionandmissionsec5_title">Companies Listed</p>
                        <p className="cozonevisionandmissionsec5_desc">
                            {/* By 2027 across top 5 cities */}
                        </p>
                    </div>

                    {/* Goal 2 */}
                    <div className="cozonevisionandmissionsec5_goal">
                        <h3 className="cozonevisionandmissionsec5_number">10,000+</h3>
                        <p className="cozonevisionandmissionsec5_title">Freelancers Supported</p>
                        <p className="cozonevisionandmissionsec5_desc">
                            Access to flexible workspaces
                        </p>
                    </div>

                    {/* Goal 3 */}
                    <div className="cozonevisionandmissionsec5_goal">
                        <h3 className="cozonevisionandmissionsec5_number">85%</h3>
                        <p className="cozonevisionandmissionsec5_title">Space Utilization</p>
                        <p className="cozonevisionandmissionsec5_desc">
                            Target improvement in office efficiency
                        </p>
                    </div>

                    {/* Goal 4
                    <div className="cozonevisionandmissionsec5_goal">
                        <h3 className="cozonevisionandmissionsec5_number">$50M+</h3>
                        <p className="cozonevisionandmissionsec5_title">Economic Impact</p>
                        <p className="cozonevisionandmissionsec5_desc">
                            Generated through space sharing
                        </p>
                    </div> */}
                </div>
            </div>
        </section>
    );
};

export default ImpactGoals;
