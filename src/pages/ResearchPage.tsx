import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { FileText, BarChart3, BookOpen, Scale } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const ResearchPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-secondary text-secondary-foreground">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl md:text-6xl font-light tracking-wide">Research & Reports</h1>
          <p className="mt-6 text-lg text-secondary-foreground/70 font-light">Evidence-based research driving policy change and public understanding.</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container max-w-3xl text-center">
        <SectionHeading title="Research Center" subtitle="Our research initiatives are in development." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { icon: FileText, label: "Reports" },
            { icon: BarChart3, label: "Data Analysis" },
            { icon: BookOpen, label: "Policy Briefs" },
            { icon: Scale, label: "Policy Advocacy" },
          ].map((s, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i}
              className="text-center p-6 rounded-xl border border-border bg-card">
              <s.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <p className="text-sm text-muted-foreground mt-1 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-muted-foreground leading-relaxed">
          The Hevel Foundation is building its research capacity. Our team will produce evidence-based reports, policy recommendations, and data analysis on violence against women. Publications will be made available here as they are completed.
        </p>
      </div>
    </section>
  </div>
);

export default ResearchPage;
