import FeatureCard from "../components/FeatureCard";
import { featuresData } from "../utils/data";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero fade-in">
        <h1>Welcome to My Business</h1>
        <p>We build modern, responsive and high-quality websites.</p>
        <button>Get Started</button>
      </section>

      {/* Features Section */}
      <section className="features-card fade-in">
        {featuresData.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </section>
    </div>
  );
};

export default Home;