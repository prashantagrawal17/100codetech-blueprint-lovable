import { motion } from "framer-motion";
import CTAButton from "../shared/CTAButton";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      <div className="container-max relative z-10 py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="accent-line" />
            <span className="text-primary text-sm font-display font-medium tracking-widest uppercase">
              AI Studio · Microservices · Cloud
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[0.95] mb-8">
            Transforming
            <br />
            Ideas Into
            <br />
            <span className="text-primary">Digital Solutions</span>
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed mb-10">
            Enterprise-grade AI systems, cloud-native architectures, and intelligent automation — engineered for scale.
          </p>

          <div className="flex flex-wrap gap-4">
            <CTAButton>Explore Our Platform</CTAButton>
            <CTAButton variant="outline">View Architecture →</CTAButton>
          </div>
        </motion.div>

        {/* Metrics bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-10"
        >
          {[
            { value: "150+", label: "Projects Deployed" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "40+", label: "Enterprise Clients" },
            { value: "12", label: "Technology Stacks" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-display font-bold text-foreground">{stat.value}</div>
              <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
