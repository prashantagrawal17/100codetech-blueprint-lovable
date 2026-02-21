import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const articles = [
  {
    tag: "Architecture",
    title: "Why Event-Driven Microservices Outperform Monoliths at Scale",
    excerpt: "An in-depth analysis of how event sourcing and CQRS patterns enable enterprises to achieve sub-second response times across distributed systems.",
    date: "Feb 2025",
  },
  {
    tag: "AI Engineering",
    title: "Building Production-Grade LLM Pipelines: Lessons from the Field",
    excerpt: "Key engineering decisions we've made deploying large language models for enterprise clients — from fine-tuning to inference optimization.",
    date: "Jan 2025",
  },
  {
    tag: "Cloud",
    title: "Multi-Cloud Strategy: Beyond Vendor Lock-In",
    excerpt: "How we architect cloud-agnostic infrastructure using Terraform, Kubernetes, and abstraction layers that keep enterprises flexible.",
    date: "Dec 2024",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const Insights = () => {
  return (
    <section className="section-spacing bg-background" id="insights">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Insights"
            title="Engineering Perspectives"
            description="Deep-dive articles from our engineering leadership on architecture, AI, and cloud infrastructure."
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="surface-card p-8 hover-elevate group cursor-pointer flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs px-3 py-1 rounded-md bg-primary/10 text-primary font-display font-medium">{article.tag}</span>
                <span className="text-xs text-muted-foreground">{article.date}</span>
              </div>
              <h3 className="font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-[240ms] leading-snug">
                {article.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{article.excerpt}</p>
              <span className="text-primary text-sm font-display font-medium mt-6 inline-block">Read Article →</span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
