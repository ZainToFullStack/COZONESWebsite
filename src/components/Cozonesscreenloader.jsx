import React from "react";
import "../components/style/pages/cozonesscreenloader.css";
import loadinglogo from "../components/assets/logoassets/CoZoneLogo.png"
const CozonesLoader = () => {
    return (
        <div className="cozoneloader_main">
            <div className="cozoneloader_spinner"><img src={loadinglogo} alt="" /></div>
            <hr />
        </div>
    );
};

export default CozonesLoader;
