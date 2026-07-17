import FeatureCard from "./FeatureCard";

function Features() {
  const features = [
    {
      icon: "🤖",
      title: "Local AI Model",
      description:
        "Uses Ollama and Llama locally without requiring a paid API key.",
    },
    {
      icon: "☕",
      title: "Spring AI",
      description:
        "Connects React with Spring Boot using the Spring AI ChatClient.",
    },
    {
      icon: "🔒",
      title: "Private",
      description:
        "Questions are processed locally on your system through Ollama.",
    },
  ];

  return (
    <section className="features-section">
      <div className="section-heading">
        <span>Application Features</span>
        <h2>Simple Spring AI Architecture</h2>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Features;