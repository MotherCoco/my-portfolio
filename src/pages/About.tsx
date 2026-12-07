export default function About() {
  return (
    <div className="container">
      <div className="card">
        <h1>About Me</h1>
        <p style={{ marginTop: "0.75rem" }}>
          I am Winshley Tautho Lavador, a Bachelor of Science in Information Technology student from Danao City, Cebu. I enjoy building practical web and desktop systems using PHP, MySQL, C# ASP.NET Core MVC, Java, and React + TypeScript.
        </p>
        <h3 style={{ marginTop: "1.25rem" }}>Skills & Technologies</h3>
        <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
          <li>Frontend: HTML, CSS, React, TypeScript</li>
          <li>Backend: PHP, C# (ASP.NET Core MVC), Java</li>
          <li>Databases: MySQL, SQL Server</li>
        </ul>
      </div>
    </div>
  );
}