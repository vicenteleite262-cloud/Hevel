import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const campaigns = [
  { title: "Hevel Dignity Campaign", desc: "Our flagship campaign aiming to restore dignity and safety to survivors of domestic violence through comprehensive support, legal aid, and community reintegration programs.", status: "Planned" },
  { title: "Voices Unsilenced", desc: "A global storytelling initiative to amplify the voices of women who have survived violence, creating platforms for healing and public awareness.", status: "Planned" },
  { title: "Safe Futures Initiative", desc: "Building safe houses and emergency shelters in underserved regions, providing immediate refuge and long-term support for at-risk women.", status: "Planned" },
];

const CampaignsPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-secondary text-secondary-foreground">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl md:text-6xl font-light tracking-wide">Our Campaigns</h1>
          <p className="mt-6 text-lg text-secondary-foreground/70 font-light">Organized action for lasting change. Explore our planned campaigns.</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container">
        <SectionHeading title="Planned Campaigns" subtitle="Campaigns we are preparing to launch." />
        <div className="grid md:grid-cols-3 gap-6">
          {campaigns.map((c, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i}
              className="p-8 rounded-xl border border-border bg-card hover:shadow-lg transition-shadow">
              <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary mb-4">{c.status}</span>
              <h3 className="font-display text-xl font-medium text-card-foreground">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default CampaignsPage;
