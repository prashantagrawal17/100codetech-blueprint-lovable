import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const layers = [
  {
    label: "Frontend Layer",
    description: "React / Flutter / Ionic applications with SSR, PWA capabilities, and component-driven architecture.",
    color: "border-blue-500/30",
  },
  {
    label: "API Gateway",
    description: "Node.js gateway with rate limiting, authentication, request routing, and load balancing.",
    color: "border-primary/30",
  },
  {
    label: "Microservices Layer",
    description: "Spring Boot services with event sourcing, CQRS, saga orchestration, and distributed tracing.",
    color: "border-primary/40",
  },
  {
    label: "AI Studio Engine",
    description: "Model inference, training pipelines, vector databases, and intelligent decision automation.",
    color: "border-primary/50",
  },
  {
    label: "Cloud Infrastructure",
    description: "AWS / GCP multi-region deployment with Kubernetes, Terraform IaC, and observability stack.",
    color: "border-primary/60",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ArchitectureFlow = () => {
  return (
    <section className="section-spacing bg-card/30" id="architecture">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Architecture"
            title="System Architecture"
            description="A vertically integrated engineering stack where every layer communicates through well-defined contracts and event-driven protocols."
            align="center"
          />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.label}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={`surface-card p-6 border-l-2 ${layer.color} hover-elevate`}>
                <h3 className="font-display font-semibold text-foreground mb-1">{layer.label}</h3>
                <p className="text-muted-foreground text-sm">{layer.description}</p>
              </div>
              {i < layers.length - 1 && (
                <div className="flex justify-center py-2">
                  <div className="w-px h-8 bg-border relative">
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary/50" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitectureFlow;
