import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <div className="hero-card">
        <div className="hero-circle"></div>
        <p className="hero-greeting">Hello, I am</p>
        <h1 className="hero-name">Winshley T. Lavador</h1>
        <p className="hero-role">Third-Year Information Technology Student</p>
        <hr className="hero-divider" />
        <p className="hero-bio">
          I am pursuing a Bachelor of Science in Information Technology at Cebu Technological University - Danao Campus. I enjoy building practical web and desktop systems, solving problems, and designing clean user interfaces.
        </p>
        <Link to="/projects" className="hero-link">
          View my Projects
        </Link>
      </div>
    </div>
  );
}