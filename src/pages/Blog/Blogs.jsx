
import { Link } from "react-router-dom";
import blogs from "../../assets/common/blogs.jpg";
import "./Blogs.css";

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Right Digital Marketing Agency",
    description:
      "Explore services, pricing, strategies and tips to find the right marketing partner for business growth.",
    image: blogs,
    category: "Digital Marketing",
    path: "/blogs/blog1",
  },
];

export default function Blogs() {
  return (
    <section className="blogs-section">
      <div className="blogs-heading">
        <h1>Our Latest Blogs</h1>
        <p>Insights, strategies and ideas for digital growth.</p>
      </div>

      <div className="blogs-container">
        {blogPosts.map((post) => (
          <article className="blog-card" key={post.id}>
            <Link to={post.path}>
              <img src={post.image} alt={post.title} />
            </Link>

            <div className="blog-content">
              <span className="blog-category">
                {post.category}
              </span>

              <h2>{post.title}</h2>
              <p>{post.description}</p>

              <Link className="read-more" to={post.path}>
                Read More →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
