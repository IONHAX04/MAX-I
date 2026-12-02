import { Link } from "react-router-dom";

import blog1Image1 from "../../assets/blogImages/blog1-image1.png";
import blog2Image1 from "../../assets/blogImages/blog2-image1.png";
import blog3Image1 from "../../assets/blogImages/blog3-image1.png";
import blog4Image1 from "../../assets/blogImages/blog4-image1.png";
import blog5Image1 from "../../assets/blogImages/blog5-image1.png";

import "../../pages/Blog/Blogs.css";

export default function Blogs() {
  return (
    <main className="blog-list-page">
      <h1 className="blog-list-title">Our Blogs</h1>

      <div className="blog-grid">
        {/* Blog 1 */}
        <Link
          to="/blogs/how-to-choose-the-right-digital-marketing-agency-for-your-business"
          className="blog-card"
        >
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

        {/* Blog 2 */}
        <Link
          to="/blogs/digital-transformation-strategies-for-small-and-medium-businesses"
          className="blog-card"
        >
          <img
            src={blog2Image1}
            alt="Digital Transformation Strategies for Small and Medium Businesses"
            className="blog-card-image"
          />

          <div className="blog-card-content">
            <h2 className="blog-card-title">
              Digital Transformation Strategies for Small and Medium Businesses
            </h2>

            <p className="blog-card-description">
              Explore digital transformation strategies to improve business
              efficiency, customer experience, automation, cybersecurity, and growth.
            </p>

            <span className="blog-card-link">Read More →</span>
          </div>
        </Link>

        {/* Blog 3 and future blogs can be added here */}

{/* Blog 3 */}
<Link
to="/blogs/how-ai-is-transforming-digital-marketing-in-2026"
  className="blog-card"
>
  <img
    src={blog3Image1}
    alt="How AI Is Transforming Digital Marketing in 2026"
    className="blog-card-image"
  />

  <div className="blog-card-content">
    <h2 className="blog-card-title">
      How AI Is Transforming Digital Marketing in 2026
    </h2>

    <p className="blog-card-description">
      Discover how AI is transforming digital marketing through smarter
      SEO, personalized campaigns, automation, analytics and AI powered
      advertising.
    </p>

    <span className="blog-card-link">Read More →</span>
  </div>
</Link>

{/* Blog 4 */}
<Link
  to="/blogs/ppc-services-in-salem"
  className="blog-card blog-card-4"
>
  <img
    src={blog4Image1}
    alt="PPC Services in Salem"
    className="blog-card-image"
  />

  <div className="blog-card-content">
    <h2 className="blog-card-title">
      PPC Services in Salem: Accelerate Your Business Growth
    </h2>

    <p className="blog-card-description">
      Explore how PPC advertising helps businesses in Salem
      reach targeted customers, generate quality leads and
      improve advertising performance.
    </p>

    <span className="blog-card-link">Read More →</span>
  </div>
</Link>

{/* Blog 5 - Healthcare Digital Marketing */}
<Link
  to="/blogs/digital-marketing-agency-for-healthcare"
  className="blog-card"
>
  <img
    src={blog5Image1}
    alt="Digital Marketing Agency for Healthcare"
    className="blog-card-image"
  />

  <div className="blog-card-content">
    <h2 className="blog-card-title">
      Digital Marketing Agency for Healthcare: How to Grow Your Hospital, Clinic or Healthcare Business Online
    </h2>

    <p className="blog-card-description">
      Discover how healthcare businesses can improve online
      visibility, build patient trust and generate enquiries
      through SEO, website development, social media and
      digital marketing.
    </p>

    <span className="blog-card-link">Read More →</span>
  </div>
</Link>

      </div>
    </main>
  );
}