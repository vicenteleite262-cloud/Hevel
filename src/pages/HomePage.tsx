import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Users, Globe, BookOpen, Megaphone, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import heroBg from "@/assets/hero-bg.jpg";
import globalMap from "@/assets/global-map.jpg";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const smoothEase = [0.25, 0.46, 0.45, 0.94] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: smoothEase } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: smoothEase },
  }),
};

const slideFromLeft = {
  hidden: { opacity: 0, x: -60, filter: "blur(4px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: smoothEase } },
};

const slideFromRight = {
  hidden: { opacity: 0, x: 60, filter: "blur(4px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: smoothEase } },
};

const programs = [
  { icon: Shield, title: "Survivor Support", desc: "Comprehensive care and resources for survivors of violence." },
  { icon: Megaphone, title: "Awareness Campaigns", desc: "Global campaigns to educate and prevent violence against women." },
  { icon: BookOpen, title: "Research & Policy", desc: "Evidence-based research driving policy change worldwide." },
  { icon: Users, title: "Community Protection", desc: "Building safe community networks and support systems." },
  { icon: Heart, title: "Youth Education", desc: "Educating the next generation about respect and equality." },
  { icon: Globe, title: "Global Advocacy", desc: "Advocating for stronger laws and international protections." },
];

const HomePage = () => (
  <div>
    {/* Hero */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      >
        <img src={heroBg} alt="Women standing in solidarity" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-secondary/90" />
      </motion.div>
      <div className="relative z-10 container text-center py-32">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.span
            variants={fadeUp}
            className="inline-block mb-6 px-4 py-1.5 text-xs font-light uppercase tracking-[0.3em] text-primary-foreground/80 border border-primary-foreground/20 rounded-full"
          >
            Hevel Foundation
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-extralight text-primary-foreground leading-tight max-w-4xl mx-auto tracking-wide"
          >
            Protecting women.<br />
            <span className="font-light">Supporting survivors.</span><br />
            Building a safer world.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto font-light tracking-wide"
          >
            A global movement dedicated to ending violence against women through protection, education, advocacy, and lasting systemic change.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/volunteer"><Button size="lg" className="text-base px-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">Volunteer With Us</Button></Link>
            <Link to="/donate"><Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">Support Our Mission</Button></Link>
            <Link to="/about"><Button size="lg" variant="ghost" className="text-base px-8 text-primary-foreground/80 hover:text-primary-foreground">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
          </motion.div>
        </motion.div>
      </div>
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-primary-foreground/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>

    {/* About */}
    <section className="section-padding bg-warm overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={slideFromLeft}
          >
            <span className="text-sm font-medium uppercase tracking-wider text-primary">About the Foundation</span>
            <h2 className="font-display text-3xl md:text-4xl font-light mt-2 text-foreground tracking-wide">
              A Foundation Built on<br /><span className="text-primary font-normal">Compassion & Action</span>
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              The Hevel Foundation was established with a clear purpose: to protect women affected by violence and to create a world where every woman can live free from fear.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our approach combines direct support for survivors with systemic advocacy, research-driven policy recommendations, and community-based protection networks.
            </p>
            <Link to="/about">
              <Button className="mt-8" variant="outline">Read Our Story <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-4"
          >
            {[{ n: "Trust", d: "Building trust with communities worldwide" }, { n: "Safety", d: "Creating safe spaces for survivors" }, { n: "Strength", d: "Empowering women to rebuild their lives" }, { n: "Hope", d: "Inspiring hope through collective action" }].map((v, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -6, boxShadow: "0 20px 40px -12px hsl(271 56% 40% / 0.15)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-background p-6 rounded-lg border border-border cursor-default"
              >
                <h4 className="font-display font-medium text-lg text-foreground">{v.n}</h4>
                <p className="text-sm text-muted-foreground mt-2">{v.d}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>

    {/* Programs */}
    <section className="section-padding bg-background overflow-hidden">
      <div className="container">
        <SectionHeading title="Our Programs" subtitle="Comprehensive initiatives designed to protect, support, and empower women globally." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {programs.map((p, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              custom={i}
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px hsl(271 56% 40% / 0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors duration-300 cursor-default"
            >
              <motion.div
                className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.5 } }}
              >
                <p.icon className="h-6 w-6 text-primary" />
              </motion.div>
              <h3 className="font-display text-xl font-medium text-card-foreground">{p.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Global Map */}
    <section className="relative py-20 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <img src={globalMap} alt="Global reach" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/50" />
      </motion.div>
      <div className="relative z-10 container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-light text-primary-foreground tracking-wide">Our Global Vision</h2>
          <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto font-light">
            The Hevel Foundation aims to build a worldwide network of protection, support, and advocacy for women everywhere.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
            <Link to="/about"><Button size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">Learn More</Button></Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Volunteer CTA */}
    <section className="section-padding bg-primary overflow-hidden">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: smoothEase }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-light text-primary-foreground tracking-wide">Join Our Mission</h2>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto font-light">
            Whether you volunteer your time, make a donation, or spread awareness — every action counts in creating a safer world for women.
          </p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div variants={fadeUp} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/volunteer"><Button size="lg" variant="secondary" className="text-base px-8">Become a Volunteer</Button></Link>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/donate"><Button size="lg" variant="outline" className="text-base px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">Support Us</Button></Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  </div>
);

export default HomePage;
