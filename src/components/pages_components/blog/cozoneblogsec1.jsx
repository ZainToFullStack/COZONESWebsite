import React from "react";
import "../../style/pages/visionandmission/visionandmissionsec1.css";

const Blogsection1 = ({ heading, text }) => {
  return (
    <section className="cozone_vision_main">
      <div className="cozone_vision_container">
        <h1 className="cozone_vision_heading">{heading}</h1>
        <p className="cozone_vision_text">
          {text}
        </p>
      </div>
    </section>
  );
};

export default Blogsection1;
