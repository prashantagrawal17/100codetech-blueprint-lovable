import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Requirements engineering, stakeholder alignment, and system constraints analysis.",
  },
  {
    number: "02",
    title: "Architecture",
    description: "Service decomposition, API contracts, data modeling, and infrastructure planning.",
  },
  {
    number: "03",
    title: "Development",
    description: "Sprint-based engineering with CI/CD, code reviews, and automated quality gates.",
  },
  {
    number: "04",
    title: "AI Integration",
    description: "Model training, inference deployment, and intelligent feature embedding.",
  },
  {
    number: "05",
    title: "Deployment",
    description: "Blue-green deployments, canary releases, and multi-region cloud provisioning.",
  },
  {
    number: "06",
    title: "Growth Automation",
    description: "Monitoring, auto-scaling, performance optimization, and continuous delivery.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const DevProcess = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Process"
            title="Development Lifecycle"
            description="A structured, repeatable engineering process designed for enterprise delivery."
            align="center"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="surface-card p-8 hover-elevate group relative"
            >
              <span className="text-5xl font-display font-bold text-border group-hover:text-primary/20 transition-colors duration-[240ms] absolute top-6 right-6">
                {step.number}
              </span>
              <h3 className="font-display font-semibold text-foreground text-lg mb-3 mt-4">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DevProcess;
