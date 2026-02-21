import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";
import SquareCard from "../shared/SquareCard";
import { Code2, Cloud, Cpu, Layers, Smartphone, Settings } from "lucide-react";

const services = [
  {
    icon: <Cpu size={20} />,
    title: "AI & Machine Learning",
    description: "Custom AI solutions including NLP, computer vision, predictive analytics, and intelligent document processing systems.",
  },
  {
    icon: <Layers size={20} />,
    title: "Microservices Architecture",
    description: "Decomposed, event-driven service architectures built with Spring Boot, Node.js, and containerized deployments.",
  },
  {
    icon: <Cloud size={20} />,
    title: "Cloud Engineering",
    description: "Multi-cloud infrastructure design on AWS, GCP, and Azure with IaC, CI/CD pipelines, and zero-downtime deployments.",
  },
  {
    icon: <Code2 size={20} />,
    title: "Full-Stack Development",
    description: "Production-grade applications with React, Next.js, and Flutter — backed by scalable API gateways and microservice layers.",
  },
  {
    icon: <Smartphone size={20} />,
    title: "Cross-Platform Mobile",
    description: "Enterprise mobile applications built with Flutter and Ionic, integrated with backend microservices and offline-first architecture.",
  },
  {
    icon: <Settings size={20} />,
    title: "Intelligent Automation",
    description: "RPA and AI-driven workflow automation that eliminates operational bottlenecks and scales business processes intelligently.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ServicesGrid = () => {
  return (
    <section className="section-spacing bg-card/30" id="services">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Services"
            title="Engineering Capabilities"
            description="End-to-end technology services designed for enterprises building at scale. Every service is architected for production readiness."
            align="center"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div key={service.title} {...fadeUp} transition={{ duration: 0.5, delay: i * 0.08 }}>
              <SquareCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
