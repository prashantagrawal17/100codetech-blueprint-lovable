const footerLinks = {
  Platform: ["AI Studio", "Microservices", "Cloud Engineering", "Automation"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
  Resources: ["Documentation", "Case Studies", "Architecture Guides", "API Reference"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-max py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              100Code<span className="text-primary">Tech</span>
            </span>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
              Transforming Ideas Into Digital Solutions
            </p>
          </div>
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-foreground text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors duration-[240ms]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            © 2025 100CodeTech Solution Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["LinkedIn", "GitHub", "Twitter"].map((s) => (
              <a key={s} href="#" className="text-muted-foreground text-xs hover:text-foreground transition-colors duration-[240ms]">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
