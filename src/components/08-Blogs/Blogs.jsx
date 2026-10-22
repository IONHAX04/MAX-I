
import { Link } from "react-router-dom";
import blog1Image1 from "../../assets/blogImages/blog1-image1.png";
import "../../pages/Blog/Blogs.css";

export default function Blogs() {
  return (
    <main className="blog-list-page">
      <h1 className="blog-list-title">Our Blogs</h1>

      <Link to="/blogs/blog1" className="blog-card">
        <img
          src={blog1Image1}
          alt="How to Choose the Right Digital Marketing Agency"
          className="blog-card-image"
        />

        <div className="blog-card-content">
          <h2 className="blog-card-title">
            How to Choose the Right Digital Marketing Agency
          </h2>

          <p className="blog-card-description">
            Learn how to choose the right digital marketing agency for your
            business. Explore services, pricing, strategies, and tips for growth.
          </p>

          <span className="blog-card-link">Read More →</span>
        </div>
      </Link>
    </main>
  );
}
