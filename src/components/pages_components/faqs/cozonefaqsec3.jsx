import React from "react";
import "../../style/pages/faqs/cozonefaq.css"; // use same css as your cozone faq

const faqCategories = [
    {
        title: "Booking & Cancellation",
        iconPath: "M5 3a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V9.414a2 2 0 00-.586-1.414l-4.414-4.414A2 2 0 0014.586 3H5z",
        faqs: [
            {
                id: 1,
                question: "How far in advance do I need to book?",
                answer:
                    "It depends on the provider and space availability. Some listings allow same-day bookings, while others prefer advance notice. Real-time availability calendars will help you see and plan accordingly."
            },
            {
                id: 2,
                question: "What if I need to cancel or reschedule?",
                answer:
                    "Each listing includes its own cancellation and rescheduling policy. Refunds, credits, or rescheduling depend on the provider’s policy and the timing of cancellation."
            },
            {
                id: 3,
                question: "Can I list for part-time (e.g., only certain days or hours)?",
                answer:
                    "Yes! Many listings allow partial availability, such as specific weekdays or hours. Providers can specify exactly when their space is available."
            }
        ]
    },
    {
        title: "Safety & Quality",
        iconPath: "M12 2a10 10 0 00-10 10c0 4.418 2.867 8.167 6.84 9.507a.999.999 0 00.32.053h5.68a.999.999 0 00.32-.053C19.133 20.167 22 16.418 22 12A10 10 0 0012 2z",
        faqs: [
            {
                id: 4,
                question: "How do you ensure the quality of listed spaces?",
                answer:
                    "Cozone ensures quality by requiring verified photos, provider identity checks, minimum standards (internet, power, cleanliness), and user reviews. Regular quality audits maintain high standards."
            },
            {
                id: 5,
                question: "What amenities are typically included?",
                answer:
                    "Common amenities include high-speed internet, power backup, ergonomic furniture, air conditioning, clean restrooms, kitchen facilities, meeting rooms, and 24/7 access (where applicable)."
            },
            {
                id: 6,
                question: "What happens if something goes wrong (internet down, cleanliness issue)?",
                answer:
                    "If a space doesn’t meet what was advertised, users can report issues directly through the app within a defined time window for review and resolution."
            }
        ]
    }
];

const CozoneBookingFaq = () => {
    return (
        <section className="cozonefaq_section">
            <h2 className="cozonefaq_heading">Booking & Safety FAQs</h2>
            <p className="cozonefaq_subtitle">
                Everything you need to know about booking, cancellations, safety, and quality at Cozone.
            </p>

            {faqCategories.map((category, i) => (
                <div key={i} className="cozonefaq_container">
                    <div className="cozonefaq_header">
                        <svg
                            className="cozonefaq_icon"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path d={category.iconPath} />
                        </svg>
                        {category.title}
                    </div>

                    {category.faqs.map((item) => (
                        <details key={item.id} className="cozonefaq_item">
                            <summary className="cozonefaq_summary">
                                {item.question}
                                <svg
                                    className="cozonefaq_arrow"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </summary>
                            <p className="cozonefaq_text">{item.answer}</p>
                        </details>
                    ))}
                </div>
            ))}
        </section>
    );
};

export default CozoneBookingFaq;
