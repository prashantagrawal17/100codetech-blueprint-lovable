import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../shared/SectionHeader";
import CTAButton from "../shared/CTAButton";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
};

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  const inputClasses =
    "w-full bg-secondary border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-[240ms]";

  return (
    <section className="section-spacing bg-card/30" id="contact">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div {...fadeUp} transition={{ duration: 0.5 }}>
            <SectionHeader
              label="Contact"
              title="Start a Conversation"
              description="Whether you're exploring AI integration, planning a cloud migration, or architecting a new platform — let's discuss your engineering challenges."
            />
            <div className="space-y-6 mt-8">
              {[
                { label: "Email", value: "engineering@100codetech.com" },
                { label: "Location", value: "India · Remote-First" },
                { label: "Response Time", value: "Within 24 hours" },
              ].map((info) => (
                <div key={info.label} className="flex gap-3 items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <div>
                    <span className="text-muted-foreground text-sm">{info.label}: </span>
                    <span className="text-foreground text-sm font-medium">{info.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="surface-card p-8 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Name"
                className={inputClasses}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email"
                placeholder="Email"
                className={inputClasses}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <input
              type="text"
              placeholder="Company"
              className={inputClasses}
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <textarea
              placeholder="Tell us about your project requirements, technical challenges, or architecture goals..."
              rows={5}
              className={`${inputClasses} resize-none`}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <CTAButton className="w-full">Submit Inquiry</CTAButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
