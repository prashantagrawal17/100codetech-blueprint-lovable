import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const FounderVision = () => {
  return (
    <section className="section-spacing bg-card/30">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <SectionHeader
              label="Vision"
              title="Engineering Leadership"
            />
            <blockquote className="text-lg text-muted-foreground leading-relaxed border-l-2 border-primary pl-6 mb-8">
              "We don't build software — we architect systems that think, scale, and evolve. The future of enterprise technology isn't about writing more code. It's about engineering intelligence into every layer of the stack."
            </blockquote>
            <div>
              <p className="font-display font-semibold text-foreground">Founder & CTO</p>
              <p className="text-muted-foreground text-sm">100CodeTech Solution Pvt Ltd</p>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="surface-card p-8"
          >
            <h3 className="font-display font-semibold text-foreground mb-6">Company Principles</h3>
            <div className="space-y-5">
              {[
                { title: "Architecture Over Features", desc: "We invest in system design before writing a single line of production code." },
                { title: "Intelligence as Infrastructure", desc: "AI isn't an add-on. It's woven into the foundation of every platform we build." },
                { title: "Scalability by Design", desc: "Every component is engineered to handle 10x load without re-architecture." },
                { title: "Operational Excellence", desc: "Observability, automation, and continuous delivery are non-negotiable standards." },
              ].map((p) => (
                <div key={p.title} className="flex gap-3 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <div>
                    <p className="font-display font-medium text-foreground text-sm">{p.title}</p>
                    <p className="text-muted-foreground text-sm">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FounderVision;
