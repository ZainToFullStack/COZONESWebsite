import React, { useState } from "react";
import "../../style/pages/faqs/cozonefaqsec2.css";

const faqData = [
    {
        id: 1,
        question: "What is COZONES?",
        answer:
            "Cozones is a platform that helps people find flexible workspaces in Pakistan. Students, freelancers, and businesses can use professional spaces to study, work, or collaborate."
    },
    {
        id: 2,
        question: "Who can list a workspace on COZONES?",
        answer:
            "Anyone who owns a workspace like an office, meeting room, or desk can list it on Cozones so others can use it."
    },
    {
        id: 3,
        question: "Who can book a workspace on COZONES?",
        answer:
            "Students, freelancers, startups, small businesses, and remote workers can book a workspace through Cozones whenever they need it."
    },
    {
        id: 4,
        question: "What is CoZone’s mission?",
        answer:
            "Cozones wants to make it easy for workspace owners to share space and for students or professionals to find flexible, affordable, and ready-to-use spaces. Everything is simple to use through the app."
    },
    {
        id: 5,
        question: "Is COZONES available across Pakistan?",
        answer:
            "Yes, Cozones is growing in major cities like Lahore, Karachi, and Islamabad so more people, including students, can use workspaces anywhere they need."
    }
];

const FaqSection = () => {
    const [openId, setOpenId] = useState(1); // first FAQ open by default

    const toggleFaq = (id) => {
        setOpenId(openId === id ? null : id); // if clicked again, close it
    };

    return (
        <section className="cozonefaq_section">
            <h2 className="cozonefaq_heading">Frequently Asked Questions</h2>
            <p className="cozonefaq_subtitle">
                Get answers to common questions about flexible workspace sharing in Pakistan
            </p>

            <div className="cozonefaq_container">
                {faqData.map((faq) => (
                    <div
                        key={faq.id}
                        className={`cozonefaq_item ${openId === faq.id ? "open" : ""}`}
                    >
                        <div
                            className="cozonefaq_summary"
                            onClick={() => toggleFaq(faq.id)}
                        >
                            {faq.question}
                            <svg
                                className={`cozonefaq_arrow ${openId === faq.id ? "rotate" : ""}`}
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </div>
                        {openId === faq.id && (
                            <p className="cozonefaq_text">{faq.answer}</p>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FaqSection;
