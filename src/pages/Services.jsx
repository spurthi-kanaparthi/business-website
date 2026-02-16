import ServiceCard from "../components/serviceCard";

const Services = () => {
  const servicesData = [
    {
      title: "Web Development",
      description: "Modern and responsive website development using React."
    },
    {
      title: "UI/UX Design",
      description: "Clean and user-friendly interface design."
    },
    {
      title: "Performance Optimization",
      description: "Improving website speed and performance."
    },
    {
      title: "SEO Optimization",
      description: "Making your website rank better on search engines."
    }
  ];

  return (
    <div className="services-card scale-in">
      <h1>Our Services</h1>
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </div>
  );
};

export default Services;
