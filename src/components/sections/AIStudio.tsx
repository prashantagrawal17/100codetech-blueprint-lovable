import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const features = [
  {
    title: "Model Training & Fine-Tuning",
    description: "Custom LLM fine-tuning pipelines built on enterprise data with secure, auditable model versioning.",
  },
  {
    title: "Inference APIs",
    description: "Low-latency inference endpoints deployed across distributed edge nodes with automatic scaling.",
  },
  {
    title: "Data Pipeline Orchestration",
    description: "ETL and streaming data pipelines engineered for real-time AI feature extraction and enrichment.",
  },
  {
    title: "AI Workflow Automation",
    description: "End-to-end workflow automation using intelligent agents, decision trees, and adaptive business logic.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const AIStudio = () => {
  return (
    <section className="section-spacing bg-background" id="ai-studio">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <SectionHeader
              label="AI Studio"
              title="Intelligence, Engineered at Scale"
              description="Our AI Studio is the core engine powering intelligent systems — from custom model training to production-grade inference APIs. Built for enterprises that demand precision, security, and performance."
            />
            <div className="surface-card p-6 mt-8 glow-accent">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground font-display">System Status: All Services Operational</span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Models Deployed", value: "24" },
                  { label: "Avg Latency", value: "12ms" },
                  { label: "Daily Inferences", value: "2.4M" },
                ].map((m) => (
                  <div key={m.label} className="surface-elevated p-3 rounded-lg">
                    <div className="text-xl font-display font-bold text-foreground">{m.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="surface-card p-6 hover-elevate"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-primary text-xs font-display font-bold">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIStudio;
