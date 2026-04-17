import React from "react";
import { HashLink } from "react-router-hash-link"; // ✅ Import HashLink instead of Link
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import CoZoneLogo2 from "../assets/logoassets/cozonelogo_2.png";
import "../style/headerandfooter/footer.css";
import { CiLinkedin } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="cozonefooter_main">
      {/* === LOGO SECTION === */}
      <div className="cozonefooter_col cozonefooter_logo_section">
        <div className="cozonefooter_logo">
          <img
            src={CoZoneLogo2}
            alt="CoZone Logo"
            className="cozonefooter_logo_img"
          />
        </div>
        <p className="cozonefooter_logo_desc">
          <b>COZONES</b> is Pakistan’s leading coworking and flexible workspace platform, connecting companies with freelancers, startups, and remote teams nationwide. Find modern and affordable coworking spaces in Karachi, Lahore, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, Sialkot, and Gujranwala — all in one place.
        </p>
      </div>

      {/* === QUICK LINKS === */}
      <div className="cozonefooter_col">
        <h3 className="cozonefooter_heading">Quick Links</h3>
        <ul className="cozonefooter_list">
          <li>
            <HashLink smooth className="cozonefooter_link" to="/vision&mission">
              Vision
            </HashLink>
          </li>
          <li>
            {/* ✅ Smooth scroll to section with ID #researchs */}
            <HashLink smooth className="cozonefooter_link" to="/vision&mission#researchs">
              Research
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/blog">
              Blog
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/faq">
              FAQ
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/survey">
              Take Survey
            </HashLink>
          </li>
          {/* <li>
            <HashLink smooth className="cozonefooter_link" to="/pricing">
              Pricing
            </HashLink>
          </li> */}
        </ul>
      </div>

      {/* === LEGAL === */}
      {/* <div className="cozonefooter_col">
        <h3 className="cozonefooter_heading">Legal</h3>
        <ul className="cozonefooter_list">
          <li>
            <HashLink smooth className="cozonefooter_link" to="/terms">
              Terms of Service
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/privacy">
              Privacy Policy
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/disclaimer">
              Legal Disclaimer
            </HashLink>
          </li>
          <li>
            <HashLink smooth className="cozonefooter_link" to="/agreement">
              User Agreement
            </HashLink>
          </li>
        </ul>
      </div> */}

      {/* === DIVIDER === */}
      <div className="cozonefooter_divider"></div>

      {/* === FOOTER BOTTOM === */}
      <div className="cozonefooter_bottom">
        <p className="cozonefooter_copy">
          © {new Date().getFullYear()} <b>COZONES</b> — Pakistan’s flexible workspace network.
          All rights reserved.
        </p>
        <div className="cozonefooter_social_icons">
          {/* <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cozonefooter_social_link"
          >
            <FaFacebookF />
          </a> */}
          <a
            href="https://www.instagram.com/co.zones?igsh=MTJxbWs3c2Z5NWRpcg=="
            target="_blank"
            rel="noopener noreferrer"
            className="cozonefooter_social_link"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.linkedin.com/company/cozones/posts/?feedView=all"
            target="_blank"
            rel="noopener noreferrer"
            className="cozonefooter_social_link"
          >
            <CiLinkedin />
          </a>
          {/* <a
            href="https://api.whatsapp.com/send/?phone=03336397213&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="cozonefooter_social_link"
          >
            <FaWhatsapp />
          </a> */}
        </div>
      </div>
    </footer >
  );
};

export default Footer;
