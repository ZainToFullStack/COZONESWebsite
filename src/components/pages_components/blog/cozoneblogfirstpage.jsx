import React from "react";
import blogData from "../../data/cozonesblogs";
import { Link } from "react-router-dom"; // for navigation
import "../../style/pages/blogs/conzonesectionblog3.css";

const BlogList = () => {
    return (
        <div className="blog-container">
            {blogData.map((blog) => (
                <div key={blog.id} className="blog-card">
                    <h2>{blog.title}</h2>
                    <p>{blog.intro}</p>
                    <Link to={`/blog/${blog.id}`} className="read-more">
                        Read More
                    </Link>
                </div>
            ))}
        </div>
    );
};

export default BlogList;
