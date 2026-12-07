import { useState } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string;
}

export default function ProjectCard({ title, description, tech }: ProjectCardProps) {
  const [likes, setLikes] = useState<number>(0);

  return (
    <div className="card">
      <h3>{title}</h3>
      <p style={{ margin: "0.5rem 0" }}>{description}</p>
      <p style={{ fontSize: "0.9rem", color: "#475569", marginBottom: "1rem" }}>
        <strong>Tech Stack:</strong> {tech}
      </p>
      <button className="btn" onClick={() => setLikes(likes + 1)}>
        ❤️ Like ({likes})
      </button>
    </div>
  );
}