import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: "1rem" }}>My Projects</h1>

      <ProjectCard
        title="Smart Room Monitoring (SRM)"
        description="A web-based campus room reservation and monitoring system built to streamline classroom scheduling."
        tech="PHP, MySQL, HTML, CSS"
      />

      <ProjectCard
        title="Cebu Laag Map"
        description="An interactive tourist guide and navigation web app showcasing destinations across Danao, Cebu City, Lapu-Lapu, Carcar, and Moalboal."
        tech="PHP, MySQL, Google Maps API"
      />

      <ProjectCard
        title="ShelfTrackMVC"
        description="A full-featured library inventory and book borrowing CRUD web application."
        tech="C#, ASP.NET Core MVC, Entity Framework Core, SQL Server"
      />
    </div>
  );
}