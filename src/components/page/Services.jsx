import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Wrench,
  Layers,
  Briefcase,
  Award,
  Monitor,
  Workflow,
  FileText,
  GitBranch,
  TestTube,
  Building2,
  ShoppingCart,
  GraduationCap,
  Cloud,
  Settings,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import Section from "../ui/Section";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

const SERVICES = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Responsive websites and web applications built with React and Next.js.",
  },
  {
    icon: Building2,
    title: "Enterprise Systems",
    desc: "Custom ERP, HR, finance, inventory, SACCO, and management solutions.",
  },
  {
    icon: Workflow,
    title: "Odoo ERP Solutions",
    desc: "Odoo implementation, module customization, integrations, and workflow automation.",
  },
  {
    icon: Wrench,
    title: "UI/UX Design",
    desc: "Intuitive interfaces, wireframes, and interactive prototypes using Figma.",
  },
  {
    icon: Database,
    title: "Database Management",
    desc: "Database architecture, optimization, administration, and data security.",
  },
  {
    icon: Briefcase,
    title: "Backend & API Development",
    desc: "Scalable REST APIs and backend services using Node.js and Express.js.",
  },
  {
    icon: Award,
    title: "System Analysis & Consulting",
    desc: "Requirements engineering, software architecture, and technical consulting.",
  },
  {
    icon: Layers,
    title: "Mobile App Development",
    desc: "Cross-platform mobile applications using React Native.",
  },
  {
    icon: Monitor,
    title: "Desktop Development",
    desc: "Business desktop applications for data processing and management.",
  },
  {
    icon: TestTube,
    title: "Software Testing & QA",
    desc: "Manual testing, automation, API testing, debugging, and quality assurance.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    desc: "Online stores with product, inventory, order, and payment management.",
  },
  {
    icon: Cloud,
    title: "Cloud & Deployment",
    desc: "Application hosting, server configuration, CI/CD, and deployment automation.",
  },
  {
    icon: GitBranch,
    title: "DevOps & CI/CD",
    desc: "Git workflows, automated builds, testing, and continuous deployment.",
  },
  {
    icon: Settings,
    title: "System Maintenance",
    desc: "Bug fixing, software updates, troubleshooting, and performance optimization.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    desc: "Application security, authentication, access control, and data protection.",
  },
  {
    icon: Smartphone,
    title: "Business Automation",
    desc: "Workflow automation, system integrations, and automated notifications.",
  },
  {
    icon: GraduationCap,
    title: "Online IT Training",
    desc: "Practical training in programming, web development, databases, and software engineering.",
  },
  {
    icon: FileText,
    title: "Technical Documentation",
    desc: "Software specifications, system documentation, technical reports, and proposals.",
  },
];

export default function Services() {
  return (
    <Section id="services" eyebrow="Services" title="What I Do">
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7 mt-12"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.15 }}
      >
        {SERVICES.map((service) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 22,
              }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan-400/40"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary dark:bg-white/10 dark:group-hover:bg-cyan-500">
                  <Icon className="h-6 w-6 text-primary transition-colors group-hover:text-primary-foreground dark:text-cyan-400 dark:group-hover:text-slate-900" />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary dark:text-white dark:group-hover:text-cyan-300">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground dark:text-slate-300">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
