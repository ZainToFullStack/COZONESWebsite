import React, { useEffect, useState } from "react";
import "../../style/pages/services/cozoneainews.css";

const AiNews = () => {
    const [articles, setArticles] = useState([]);
    const [loader, setloader] = useState(true)

    useEffect(() => {
        const apiKey = "36b70a8f412f4b97ada548375d4ce584";
        const url = `https://newsapi.org/v2/everything?q=artificial+intelligence&language=en&sortBy=publishedAt&pageSize=9&apiKey=${apiKey}`;

        fetch(url)
            .then((res) => res.json())
            .then((data) => setArticles(data.articles || []))
            .catch((err) => console.error(err))
            .finally(() => setloader(false));
    }, []);

    return (
        <div className="ai-news-container">
            <h1>Artificial Intelligence News</h1>
            {loader ? (
                <div className="ai-loader"></div>
            ) :
                < div className="ai-news-grid">
                    {articles.slice(0, 8).map((article, i) => (
                        <div key={i} className="ai-article">
                            {article.urlToImage && (
                                <div className="imcontainer"><img src={article.urlToImage} alt="AI news" /></div>
                            )}
                            <h2>{article.title ? article.title.length > 100 ? article.title.slice(0, 100) + "..." : article.title : "No Title for this"}</h2>
                            {/* <p>
                            {article.description ? article.description.length > 150 ? article.description.slice(0, 100) + "..." : article.description : "No description available."}
                        </p> */}
                            <span><a
                                href={article.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="newsaibtn"
                            >
                                Read More →
                            </a></span>
                        </div>
                    ))}
                </div>
            }
        </div >
    );
};

export default AiNews;
