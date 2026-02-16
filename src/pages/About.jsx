const About = () => {
  return (
    <div className="about-container fade-in">
      <h1>About Us</h1>

      <p className="about-text">
        We are a modern web development company focused on building
        high-quality, responsive and performance-optimized websites.
      </p>

      <h2>Our Mission</h2>
      <p className="about-text">
        Our mission is to deliver scalable digital solutions using
        modern technologies like React and advanced CSS techniques.
      </p>

      <h2>Our Team</h2>
      <div className="team-grid">
        <div className="team-card">
          <h3>Spurthi kanaparthi</h3>
          <p>Frontend Developer</p>
        </div>

        <div className="team-card">
          <h3> Spurthi kanaparthi</h3>
          <p>UI/UX Designer</p>
        </div>
      </div>
    </div>
  );
};

export default About;

