import React from "react";
import blogData from "../../data/cozonesblogs.js";
import "../../style/pages/blogs/conzonesectionblog2.css";
import { useParams, Link } from "react-router-dom";

const CozonesBlog = () => {
    const { id } = useParams();
    const blogd = blogData.find((b) => b.id == id);

    if (!blogd) {
        // Full page message when no blog found
        return (
            <section
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "100vh",
                    width: "100%",
                    textAlign: "center",
                    backgroundColor: "#f9f9f9",
                    padding: "2rem"
                }}
            >
                <h1 style={{ fontSize: "2rem", color: "#0008ffff", marginBottom: "1rem" }}>
                    Blog Not Found
                </h1>
                <p style={{ fontSize: "1.125rem", marginBottom: "2rem", color: "#555" }}>
                    Sorry, we could not find any blog with this ID.
                </p>
                <Link
                    to="/blog"
                    style={{
                        textDecoration: "none",
                        backgroundColor: "#011ccd",
                        color: "#fff",
                        padding: "0.75rem 1.5rem",
                        borderRadius: "0.5rem",
                        fontWeight: 600
                    }}
                >
                    Return to Blogs
                </Link>
            </section>
        );
    } else {
        return (
            <div className="cozoneclassessec2_blog">
                {/* Return button at the top */}
                <div style={{ marginBottom: "2rem", textAlign: "left" }}>
                    <Link
                        to="/blog"
                        style={{
                            textDecoration: "none",
                            backgroundColor: "#011ccd",
                            color: "#fff",
                            padding: "0.5rem 1.25rem",
                            borderRadius: "0.5rem",
                            fontWeight: 600
                        }}
                    >
                        ← Back to Blogs
                    </Link>
                </div>

                <div className="cozoneclassessec2_single-blog">
                    {/* Title */}
                    <h1 className="cozoneclassessec2_blog-title">{blogd.title}</h1>

                    {/* Intro */}
                    <p className="cozoneclassessec2_blog-intro">{blogd.intro}</p>

                    {/* Sections */}
                    {blogd.sections.map((section, idx) => (
                        <div key={idx} className="cozoneclassessec2_blog-section">
                            {section.heading && (
                                <h2 className="cozoneclassessec2_section-heading">{section.heading}</h2>
                            )}

                            {/* Subsections */}
                            {section.subsections &&
                                section.subsections.map((sub, subIdx) => (
                                    <div key={subIdx} className="cozoneclassessec2_blog-subsection">
                                        <h3 className="cozoneclassessec2_subsection-title">{sub.title}</h3>
                                        <p className="cozoneclassessec2_subsection-content">{sub.content}</p>
                                    </div>
                                ))}

                            {/* Paragraph content */}
                            {section.content && (
                                <p className="cozoneclassessec2_section-content">{section.content}</p>
                            )}

                            {/* List items */}
                            {section.list && (
                                <ul className="cozoneclassessec2_section-list">
                                    {section.list.map((item, listIdx) => (
                                        <li key={listIdx} className="cozoneclassessec2_list-item">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}

                    {/* Return button at the bottom */}
                    <div style={{ marginTop: "3rem", textAlign: "center" }}>
                        <Link
                            to="/blog"
                            style={{
                                textDecoration: "none",
                                backgroundColor: "#011ccd",
                                color: "#fff",
                                padding: "0.5rem 1.25rem",
                                borderRadius: "0.5rem",
                                fontWeight: 600
                            }}
                        >
                            ← Back to Blogs
                        </Link>
                    </div>
                </div>
            </div>
        );
    }
};

export default CozonesBlog;
