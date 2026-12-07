import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>Hi, I'm Winshley T. Lavador 👋</h1>
        <p style={{ margin: "1rem 0" }}>
          3rd-Year BSIT Student at Cebu Technological University - Danao Campus | Aspiring Full-Stack Developer & Student Leader.
        </p>
        <Link to="/projects">
          <button className="btn">View My Projects</button>
        </Link>
      </div>
    </div>
  );
}