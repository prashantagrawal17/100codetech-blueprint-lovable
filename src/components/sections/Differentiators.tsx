import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";
import { Shield, Zap, GitBranch, BarChart3 } from "lucide-react";

const differentiators = [
  {
    icon: <Shield size={22} />,
    title: "Enterprise Security First",
    description: "SOC 2 aligned processes, encrypted data pipelines, and zero-trust architecture patterns baked into every layer of our delivery.",
  },
  {
    icon: <Zap size={22} />,
    title: "AI-Native Engineering",
    description: "We don't bolt AI onto existing systems. We architect platforms where intelligence is a first-class citizen from Day 1.",
  },
  {
    icon: <GitBranch size={22} />,
    title: "Modular Architecture",
    description: "Every system we build is decomposed into independently deployable, testable, and scalable microservice modules.",
  },
  {
    icon: <BarChart3 size={22} />,
    title: "Measurable Outcomes",
    description: "Real-time observability, SLA-backed performance, and data-driven engineering decisions — not guesswork.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const Differentiators = () => {
  return (
    <section className="section-spacing bg-card/30">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Why Us"
            title="Engineering Differentiators"
            description="What separates us from traditional IT service providers."
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="surface-card p-8 hover-elevate flex gap-6"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary">
                {d.icon}
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">{d.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentiators;
