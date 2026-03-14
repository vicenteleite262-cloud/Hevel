import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { CheckCircle, BarChart3, Eye, Shield } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const TransparencyPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-warm">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <Eye className="h-12 w-12 text-primary mx-auto mb-6" />
          <h1 className="font-display text-4xl md:text-6xl font-light text-foreground tracking-wide">Transparency</h1>
          <p className="mt-6 text-lg text-muted-foreground font-light">Accountability is at the heart of everything we do. As we grow, we are committed to full transparency in our operations and impact.</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container max-w-3xl">
        <SectionHeading title="Our Commitment" subtitle="We believe in full accountability and open reporting." />
        <p className="text-center text-muted-foreground mb-12">
          The Hevel Foundation is in its early stages. As we launch our programs and initiatives, we will publish detailed impact metrics, financial reports, and campaign results on this page. Stay tuned for updates.
        </p>
      </div>
    </section>

    <section className="section-padding bg-secondary text-secondary-foreground">
      <div className="container max-w-3xl">
        <SectionHeading title="Accountability Principles" light />
        <div className="space-y-6">
          {[
            { icon: CheckCircle, text: "All financial records will be independently audited and published annually." },
            { icon: BarChart3, text: "Program impact will be measured using internationally recognized frameworks." },
            { icon: Shield, text: "We adhere to the highest standards of data protection and privacy." },
            { icon: Eye, text: "Regular impact reports will be published and available to all stakeholders." },
          ].map((s, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i}
              className="flex items-start gap-4 p-4 rounded-lg bg-secondary-foreground/5">
              <s.icon className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-secondary-foreground/80">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default TransparencyPage;
