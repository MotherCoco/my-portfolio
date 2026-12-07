import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container center-stage">
      <div className="glass-card glass-hero">
        <div className="glass-orb orb-top"></div>
        <div className="glass-orb orb-bottom"></div>

        <span className="glass-badge">BSIT 3A-NIGHT • CTU DANAO</span>
        <p className="hero-greeting">Hello, I am</p>
        <h1 className="hero-name">Winshley T. Lavador</h1>
        <p className="hero-role">Third-Year Information Technology Student</p>

        <hr className="glass-divider" />

        <p className="hero-bio">
          I am a third-year Bachelor of Science in Information Technology student at Cebu Technological University - Danao Campus. I enjoy building practical web and desktop applications, solving real-world problems through clean logic, and designing interactive interfaces with strong visual hierarchy and usability.
        </p>

        <div className="action-row">
          <Link to="/projects" className="glass-btn primary-action">
            Explore Projects →
          </Link>
          <Link to="/guestbook" className="glass-btn secondary-action">
            Sign Guestbook 👋
          </Link>
        </div>
      </div>
    </div>
  );
}