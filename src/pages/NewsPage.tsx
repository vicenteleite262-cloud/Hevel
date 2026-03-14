import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

const NewsPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-warm">
      <div className="container max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-4xl md:text-6xl font-light text-foreground tracking-wide">News & Updates</h1>
          <p className="mt-6 text-lg text-muted-foreground font-light">Stay informed about our latest activities, campaigns, and impact.</p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container max-w-3xl text-center">
        <SectionHeading title="Coming Soon" subtitle="We're just getting started." />
        <p className="text-muted-foreground leading-relaxed">
          The Hevel Foundation is preparing its first news and updates. As we launch our programs and campaigns, this page will be updated with articles, announcements, and stories from the field.
        </p>
      </div>
    </section>
  </div>
);

export default NewsPage;
