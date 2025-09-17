/* eslint-disable no-unused-vars */
import techImg from "../assets/images/tech.jpg";
import worldImg from "../assets/images/world.jpg";
import sportsImg from "../assets/images/sports.jpg";
import scienceImg from "../assets/images/science.jpg";
import healthImg from "../assets/images/health.jpg";
import entertainmentImg from "../assets/images/entertainment.jpg";
import nationImg from "../assets/images/nation.jpg";
import noImg from "../assets/images/no-img.png";
import "./News.css";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import NewsModal from "./NewsModal";

const categories = [
  "general",
  "world",
  "business",
  "technology",
  "entertainment",
  "sports",
  "science",
  "health",
  "nation",
];

const News = () => {
  const [headline, setHeadline] = useState(null);
  const [news, setNews] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      try {
        const url = `https://gnews.io/api/v4/top-headlines?category=${selectedCategory}&lang=en&apikey=3933435980d701aec44669bf2b49c891`;
        const response = await axios.get(url);
        const fetchedNews = response.data.articles;

        fetchedNews.forEach((article) => {
          if (!article.image) {
            article.image = noImg;
          }
        });
        setHeadline(fetchedNews[0]);
        setNews(fetchedNews.slice(1, 7));
        console.log(response);
      } catch (error) {
        console.log("Error catching news", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, [selectedCategory]);

  const handleCategoryClick = (e, category) => {
    e.preventDefault();
    setSelectedCategory(category);
  };

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    setShowModal(true);

    console.log(article);
  };

  return (
    <div className="news-app">
      <div className="news-header">
        <h1 className="logo">News App</h1>
      </div>
      <div className="news-content">
        <nav className="navbar">
          <h1 className="nav-heading">Categories</h1>
          <div className="categories">
            {categories.map((category) => (
              <a
                href="#"
                className={`nav-link ${
                  selectedCategory === category ? "active" : ""
                }`}
                key={category}
                onClick={(e) => handleCategoryClick(e, category)}
              >
                {category}
              </a>
            ))}
          </div>
        </nav>
        <div className="news-section">
          {isLoading ? (
            <div className="loader">Loading News...</div>
          ) : (
            <>
              {headline && (
                <div
                  className="headline"
                  onClick={() => handleArticleClick(headline)}
                >
                  <img src={headline.image || noImg} alt={headline.title} />
                  <h2 className="headline-title">{headline.title}</h2>
                </div>
              )}
              <div className="news-grid">
                {news.map((article, index) => (
                  <div
                    className="news-grid-item"
                    key={index}
                    onClick={() => handleArticleClick(article)}
                  >
                    <img src={article.image || noImg} alt={article.title} />
                    <h3>{article.title}</h3>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <NewsModal
          show={showModal}
          article={selectedArticle}
          onClose={() => setShowModal(false)}
        />
      </div>
      <footer>
        <p className="copyright">
          <span>News App</span>
        </p>
        <p>&copy; All rights reserved. By code and create</p>
      </footer>
    </div>
  );
};

export default News;
