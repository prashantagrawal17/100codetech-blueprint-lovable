import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const categories = [
  {
    label: "Frontend",
    techs: ["React", "Next.js", "Flutter", "Ionic", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    techs: ["Node.js", "Spring Boot", "Python", "GraphQL", "gRPC", "Kafka"],
  },
  {
    label: "AI / ML",
    techs: ["TensorFlow", "PyTorch", "OpenAI", "LangChain", "Hugging Face", "ONNX"],
  },
  {
    label: "Cloud & DevOps",
    techs: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Terraform"],
  },
  {
    label: "Data",
    techs: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "BigQuery", "Snowflake"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const TechEcosystem = () => {
  return (
    <section className="section-spacing bg-background" id="technology">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Technology"
            title="Technology Ecosystem"
            description="A curated matrix of battle-tested technologies powering our engineering solutions across every layer of the stack."
          />
        </motion.div>

        <div className="space-y-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="surface-card p-6 flex flex-col md:flex-row md:items-center gap-4"
            >
              <div className="w-32 shrink-0">
                <span className="text-sm font-display font-semibold text-primary">{cat.label}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {cat.techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-md bg-secondary text-sm text-muted-foreground border border-border hover:border-primary/30 hover:text-foreground transition-all duration-[240ms] cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechEcosystem;
