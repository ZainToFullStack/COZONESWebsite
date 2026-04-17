import React from "react";
import "../../style/pages/faqs/cozonefaqsec2.css"; // adjust path if needed

const faqData = [
    {
        id: 1,
        question: "What types of spaces are available?",
        answer:
            "Cozone offers various workspace options to suit different needs  including private offices, hot desks, meeting rooms and shared areas."
    },
    {
        id: 2,
        question: "How does pricing work?",
        answer:
            "Pricing depends on the type of space, location, duration, and included amenities. Cozone ensures transparent and flexible pricing for every workspace."
    },
    {
        id: 3,
        question: "Is there a minimum contract?",
        answer:
            "No minimum contract required! Cozone promotes flexibility, allowing you to book daily, weekly, or monthly  based on your project or business needs."
    }
];

const SpacePricing = () => {
    return (
        <section className="cozonefaq_section">
            <h2 className="cozonefaq_heading">Space Types & Pricing</h2>
            <p className="cozonefaq_subtitle">
                Explore flexible workspace options tailored to your business needs.
            </p>

            <div className="cozonefaq_container">
                <div className="cozonefaq_header">
                    <svg
                        className="cozonefaq_icon"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                    >
                        <path d="M5 3a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9.414a2 2 0 00-.586-1.414l-4.414-4.414A2 2 0 0014.586 3H5zm3 14H6v-2h2v2zm0-4H6v-2h2v2zm0-4H6V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2z" />
                    </svg>
                    <span>Workspace FAQs</span>
                </div>

                {faqData.map((item) => (
                    <details key={item.id} className="cozonefaq_item">
                        <summary className="cozonefaq_summary">
                            {item.question}
                            <svg
                                className="cozonefaq_arrow"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </summary>
                        <p className="cozonefaq_text">{item.answer}</p>
                    </details>
                ))}
            </div>
        </section>
    );
};

export default SpacePricing;
