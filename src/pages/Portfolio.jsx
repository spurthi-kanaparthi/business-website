const Portfolio = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      category: "Web App"
    },
    {
      title: "Portfolio Website",
      category: "Frontend"
    },
    {
      title: "Dashboard UI",
      category: "UI/UX"
    },
    {
      title: "Landing Page",
      category: "Marketing"
    }
  ];

  return (
    <div className="portfolio-card slide-left">
      <h1>Our Projects</h1>

      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div key={index} className="portfolio-card">
            <div className="portfolio-image"></div>
            <h3>{project.title}</h3>
            <span className="portfolio-category">
              {project.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;

