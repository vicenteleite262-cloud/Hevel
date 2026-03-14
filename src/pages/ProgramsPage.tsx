import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Shield, Megaphone, BookOpen, Users, Heart, Globe } from "lucide-react";
import programsBg from "@/assets/programs-bg.jpg";

const smoothEase = [0.25, 0.46, 0.45, 0.94] as const;

const slideUp = {
  hidden: { opacity: 0, y: 50, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.12, duration: 0.7, ease: smoothEase },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const programs = [
  { icon: Shield, title: "Survivor Support", desc: "Comprehensive care for survivors of violence including counseling, legal aid, medical support, and safe housing. We partner with local organizations to ensure culturally sensitive, accessible services.", color: "bg-primary/10 text-primary" },
  { icon: Megaphone, title: "Awareness Campaigns", desc: "Large-scale campaigns that educate communities about the realities of violence against women through digital media, community events, and partnerships.", color: "bg-accent/20 text-accent-foreground" },
  { icon: BookOpen, title: "Research & Policy", desc: "Evidence-based reports and policy recommendations to drive legislative change, working with governments and academic institutions.", color: "bg-primary/10 text-primary" },
  { icon: Users, title: "Community Protection", desc: "Building grassroots protection networks that identify at-risk women and connect them with resources through trained community advocates.", color: "bg-accent/20 text-accent-foreground" },
  { icon: Heart, title: "Youth Education", desc: "Teaching young people about healthy relationships, consent, and gender equality through school programs and community workshops.", color: "bg-primary/10 text-primary" },
  { icon: Globe, title: "Global Advocacy", desc: "Advocating for stronger international laws and protections for women through participation in forums and policy negotiations.", color: "bg-accent/20 text-accent-foreground" },
];

const ProgramsPage = () => (
  <div className="pt-20">
    <section className="relative section-padding overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img src={programsBg} alt="Programs" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
      </motion.div>
      <div className="relative z-10 container max-w-4xl text-center">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.h1
            variants={slideUp}
            custom={0}
            className="font-display text-4xl md:text-6xl font-light text-primary-foreground tracking-wide"
          >
            Programs & Initiatives
          </motion.h1>
          <motion.p variants={slideUp} custom={1} className="mt-6 text-lg text-primary-foreground/70 font-light">
            Comprehensive programs designed to protect, support, and empower women at every level.
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background overflow-hidden">
      <div className="container">
        <SectionHeading title="What We Do" subtitle="Our programs address the full spectrum of challenges faced by women affected by violence." />
        <div className="space-y-8">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideUp}
              custom={i}
              whileHover={{ x: 8, boxShadow: "0 20px 40px -12px hsl(271 56% 40% / 0.12)" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="grid md:grid-cols-[auto_1fr] gap-6 p-8 rounded-xl border border-border bg-card transition-colors duration-300 cursor-default"
            >
              <motion.div
                className={`w-16 h-16 rounded-xl ${p.color} flex items-center justify-center flex-shrink-0`}
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1, transition: { duration: 0.5 } }}
              >
                <p.icon className="h-8 w-8" />
              </motion.div>
              <div>
                <h3 className="font-display text-2xl font-medium text-card-foreground">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default ProgramsPage;
