import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import "../style/headerandfooter/header.css";
import CoZoneLogo2 from "../assets/logoassets/CoZoneLogo_2.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // 👈 track current route

  const handleLinkClick = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  const handleSurveyClick = () => {
    handleLinkClick();
    navigate("/survey");
  };

  // 👇 Check if current path is under "/services"
  const isServicesActive = location.pathname.startsWith("/services");

  return (
    <header className="cozoneheader_main" id="totop">
      {/* === LOGO === */}
      <NavLink to="/" className="cozoneheader_logo" onClick={handleLinkClick}>
        <img
          src={CoZoneLogo2}
          alt="CoZone Logo"
          className="cozoneheader_logo_img"
        />
        {/* <div className="cozoneheader_logo_text">
          <span className="cozoneheader_logo_dark">Co</span>
          <span className="cozoneheader_logo_orange">Zones</span>
        </div> */}
      </NavLink>

      {/* === HAMBURGER ICON === */}
      <div
        className="cozoneheader_menu_icon"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
      </div>

      {/* === NAVIGATION === */}
      <nav
        className={`cozoneheader_nav ${isOpen ? "cozoneheader_nav_open" : ""}`}
      >
        <ul className="cozoneheader_nav_list">
          <li>
            <NavLink
              to="/vision&mission"
              className={({ isActive }) =>
                isActive
                  ? "cozoneheader_nav_link cozoneheader_active_link"
                  : "cozoneheader_nav_link"
              }
              onClick={handleLinkClick}
            >
              Vision
            </NavLink>
          </li>

          {/* === SERVICES DROPDOWN === */}
          <li
            className="cozoneheader_dropdown"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <span
              className={`cozoneheader_nav_link ${isServicesActive ? "cozoneheader_active_link" : ""
                }`}
            >
              Services ▾
            </span>

            {isServicesOpen && (
              <ul className="cozoneheader_dropdown_menu">
                <li>
                  <NavLink
                    to="/services/cozone"
                    className="cozoneheader_dropdown_item"
                    onClick={handleLinkClick}
                  >
                    Cozone Services
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/itservices"
                    className="cozoneheader_dropdown_item"
                    onClick={handleLinkClick}
                  >
                    IT Services
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive
                  ? "cozoneheader_nav_link cozoneheader_active_link"
                  : "cozoneheader_nav_link"
              }
              onClick={handleLinkClick}
            >
              Blog
            </NavLink>
          </li>

          {/* <li>
            <NavLink
              to="/cozones app"
              className={({ isActive }) =>
                isActive
                  ? "cozoneheader_nav_link cozoneheader_active_link"
                  : "cozoneheader_nav_link"
              }
              onClick={handleLinkClick}
            >
              CoZones App
            </NavLink>
          </li> */}

<li>
  <a
    href="https://www.co-zones.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="cozoneheader_nav_link"
  >
    CoZones App
  </a>
</li>

          <li>
            <NavLink
              to="/faq"
              className={({ isActive }) =>
                isActive
                  ? "cozoneheader_nav_link cozoneheader_active_link"
                  : "cozoneheader_nav_link"
              }
              onClick={handleLinkClick}
            >
              FAQ
            </NavLink>
          </li>

          {/* <li>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                isActive
                  ? "cozoneheader_nav_link cozoneheader_active_link"
                  : "cozoneheader_nav_link"
              }
              onClick={handleLinkClick}
            >
              Pricing
            </NavLink>
          </li> */}
          

          {/* === Take Survey Button === */}
          <li>
            <button
              className="cozoneheader_btn_survey"
              onClick={handleSurveyClick}
            >
              Contact Us
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
