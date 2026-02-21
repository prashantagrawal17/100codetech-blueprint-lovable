import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";
import { ShoppingCart, Bot, LayoutDashboard, Smartphone } from "lucide-react";

const solutions = [
  {
    icon: <ShoppingCart size={22} />,
    title: "Retail Digital Platforms",
    description: "Unified commerce platforms with AI-driven recommendation engines, inventory optimization, and real-time analytics dashboards.",
    tags: ["React", "Node.js", "AI/ML", "AWS"],
  },
  {
    icon: <Bot size={22} />,
    title: "AI Automation Systems",
    description: "Intelligent workflow engines that automate document processing, decision routing, and customer interaction pipelines.",
    tags: ["Python", "LangChain", "Kafka", "GCP"],
  },
  {
    icon: <LayoutDashboard size={22} />,
    title: "Enterprise Admin Dashboards",
    description: "Real-time operational dashboards with role-based access, audit trails, and configurable business intelligence widgets.",
    tags: ["React", "Spring Boot", "PostgreSQL"],
  },
  {
    icon: <Smartphone size={22} />,
    title: "Cloud-Native Mobile Apps",
    description: "Cross-platform mobile applications with offline-first architecture, push notifications, and microservice backend integration.",
    tags: ["Flutter", "Firebase", "Kubernetes"],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const Solutions = () => {
  return (
    <section className="section-spacing bg-background" id="solutions">
      <div className="container-max">
        <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
          <SectionHeader
            label="Solutions"
            title="Enterprise Solutions"
            description="Production-grade systems we engineer for enterprises across industries."
            align="center"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="surface-card p-8 hover-elevate group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary/20 transition-colors duration-[240ms]">
                {s.icon}
              </div>
              <h3 className="font-display font-semibold text-foreground text-xl mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.description}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag} className="text-xs px-3 py-1 rounded-md bg-secondary border border-border text-muted-foreground">
                    {tag}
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

export default Solutions;
