import React, { useState } from "react";
import "../../style/pages/cozonescontactsec2.css";
import emailjs from "@emailjs/browser";

const CozonesContactSec2 = () => {
    const [formdata, setformdata] = useState({
        firstName: "",
        lastName: "",
        phonNumber: "",
        emailaddress: "",
        message: ""
    });

    const handleinputchange = (e) => {
        const { name, value } = e.target;
        setformdata({ ...formdata, [name]: value });
    };

    const handlesubmit = (e) => {
        e.preventDefault();
        // Send email using EmailJS
        emailjs.send(
            "service_7h927nt", // replace with your EmailJS service ID
            "template_9ua9ucb", // replace with your EmailJS template ID
            formdata, // data to send
            "QIct3i-WujnzWpoFI" // replace with your EmailJS public key
        ).then((response) => {
            console.log("SUCCESS!", response.status, response.text);
            alert("Message sent successfully!");
            // Reset form
            setformdata({
                firstName: "",
                lastName: "",
                phonNumber: "",
                emailaddress: "",
                message: ""
            });
        })
            .catch((err) => {
                console.error("FAILED...", err);
                alert("Failed to send message. Please try again later.");
            });
    };

    return (
        <div className="cozonescontactsec2_container">
            {/* Left Section - Contact Info */}
            <section className="cozonescontactsec2_info">
                <h2 className="cozonescontactsec2_heading">Contact Information</h2>
                <div className="cozonescontactsec2_details">
                    {/* Phone */}
                    <div className="cozonescontactsec2_item">
                        <div className="cozonescontactsec2_iconbox">
                            <svg xmlns="http://www.w3.org/2000/svg" className="cozonescontactsec2_icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2 8.5A6.5 6.5 0 018.5 2h3A6.5 6.5 0 0118 8.5v3a6.5 6.5 0 01-6.5 6.5h-3A6.5 6.5 0 012 11.5v-3z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13l3.5 3.5M15 13l-3.5-3.5" />
                            </svg>
                        </div>
                        <div>
                            <p className="cozonescontactsec2_label">Phone Number</p>
                            <a href="tel:+923336397213" className="cozonescontactsec2_value">03336397213</a>
                        </div>
                    </div>
                    <hr className="cozonescontactsec2_divider" />
                    {/* Email */}
                    <div className="cozonescontactsec2_item">
                        <div className="cozonescontactsec2_iconbox">
                            <svg xmlns="http://www.w3.org/2000/svg" className="cozonescontactsec2_icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 12v1.5a3.5 3.5 0 11-7 0V12m7 0V9a4 4 0 00-8 0v3m8 0H8m0 0v1a1 1 0 11-2 0v-1m2 0H4" />
                            </svg>
                        </div>
                        <div>
                            <p className="cozonescontactsec2_label">Email Address</p>
                            <a href="mailto:info@co-zones.com" className="cozonescontactsec2_value">
                                info@co-zones.com
                            </a>
                        </div>
                    </div>
                    <hr className="cozonescontactsec2_divider" />
                    {/* Location */}
                    <div className="cozonescontactsec2_item">
                        <div className="cozonescontactsec2_iconbox">
                            <svg xmlns="http://www.w3.org/2000/svg" className="cozonescontactsec2_icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3a3 3 0 10-6 0c0 1.657 1.343 3 3 3z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-6.5 8-11a8 8 0 10-16 0c0 4.5 8 11 8 11z" />
                            </svg>
                        </div>
                        <div>
                            <p className="cozonescontactsec2_label">Our Location</p>
                            <a href="https://maps.app.goo.gl/CXF88BL4zfwRiZeN7" target="_blank" rel="noopener noreferrer" className="cozonescontactsec2_link">
                                <p className="cozonescontactsec2_value">
                                    COZONES, 46A, Sector XX DHA Phase 3, Lahore, 54700, Pakistan
                                </p>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Right Section - Form */}
            <section className="cozonescontactsec2_form">
                <form className="cozonescontactsec2_formcontent" onSubmit={handlesubmit}>
                    <div className="cozonescontactsec2_grid">
                        <div>
                            <label className="cozonescontactsec2_labeltext">First Name</label>
                            <input name="firstName" value={formdata.firstName} onChange={handleinputchange} type="text" placeholder="Enter First Name *" className="cozonescontactsec2_input" required />
                        </div>
                        <div>
                            <label className="cozonescontactsec2_labeltext">Last Name</label>
                            <input name="lastName" value={formdata.lastName} onChange={handleinputchange} type="text" placeholder="Enter Last Name *" className="cozonescontactsec2_input" required />
                        </div>
                        <div>
                            <label className="cozonescontactsec2_labeltext">Phone Number</label>
                            <input name="phonNumber" value={formdata.phonNumber} onChange={handleinputchange} type="tel" placeholder="Enter Phone Number *" className="cozonescontactsec2_input" required />
                        </div>
                        <div>
                            <label className="cozonescontactsec2_labeltext">Email Address</label>
                            <input name="emailaddress" value={formdata.emailaddress} onChange={handleinputchange} type="email" placeholder="Enter Email Address *" className="cozonescontactsec2_input" required />
                        </div>
                    </div>
                    <div>
                        <label className="cozonescontactsec2_labeltext">Message</label>
                        <textarea name="message" value={formdata.message} onChange={handleinputchange} rows="5" placeholder="Write message..." className="cozonescontactsec2_textarea"></textarea>
                    </div>
                    <button type="submit" className="cozonescontactsec2_button">Send Message</button>
                </form>
            </section>
        </div>
    );
};

export default CozonesContactSec2;
