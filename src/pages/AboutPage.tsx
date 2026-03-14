import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { Target, Eye, Heart, Shield, Lightbulb, Users } from "lucide-react";

const smoothEase = [0.25, 0.46, 0.45, 0.94] as const;

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: smoothEase },
  }),
};

const slideUp = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { delay: i * 0.1, duration: 0.7, ease: smoothEase },
  }),
};

const values = [
  { icon: Heart, title: "Compassion", desc: "Every action is rooted in empathy and genuine care for survivors." },
  { icon: Shield, title: "Protection", desc: "We prioritize the safety and security of every woman we serve." },
  { icon: Lightbulb, title: "Innovation", desc: "Using research and technology to find new solutions." },
  { icon: Users, title: "Solidarity", desc: "Standing together across borders for collective impact." },
];

const AboutPage = () => (
  <div className="pt-20">
    <section className="section-padding bg-warm overflow-hidden">
      <div className="container max-w-4xl text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span variants={slideUp} custom={0} className="inline-block text-sm font-medium uppercase tracking-wider text-primary">About Us</motion.span>
          <motion.h1 variants={slideUp} custom={1} className="font-display text-4xl md:text-6xl font-light mt-4 text-foreground tracking-wide">Our Story</motion.h1>
          <motion.p variants={slideUp} custom={2} className="mt-6 text-lg text-muted-foreground leading-relaxed font-light">
            The Hevel Foundation was created with the belief that every woman deserves to live free from violence. We are building a global movement for protection, support, and lasting change.
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background overflow-hidden">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: smoothEase }}
            whileHover={{ y: -4, boxShadow: "0 20px 40px -12px hsl(271 56% 40% / 0.12)" }}
            className="p-10 rounded-xl bg-card border border-border"
          >
            <Target className="h-10 w-10 text-primary mb-4" />
            <h3 className="font-display text-2xl font-medium text-card-foreground">Our Mission</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              To protect women affected by violence through direct support, systemic advocacy, and community-based solutions. We work to create lasting change that ensures every woman can access safety, justice, and opportunity.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: smoothEase }}
            whileHover={{ y: -4, boxShadow: "0 20px 40px -12px hsl(271 56% 40% / 0.12)" }}
            className="p-10 rounded-xl bg-card border border-border"
          >
            <Eye className="h-10 w-10 text-accent mb-4" />
            <h3 className="font-display text-2xl font-medium text-card-foreground">Our Vision</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A world where violence against women is not tolerated, where survivors are supported with dignity, and where systems of protection exist in every community.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    <section className="section-padding bg-warm overflow-hidden">
      <div className="container">
        <SectionHeading title="Core Values" subtitle="The principles that guide everything we do." />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((v, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              custom={i}
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px hsl(271 56% 40% / 0.15)" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-center p-8 rounded-xl bg-background border border-border cursor-default"
            >
              <motion.div
                className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1, transition: { duration: 0.5 } }}
              >
                <v.icon className="h-7 w-7 text-primary" />
              </motion.div>
              <h4 className="font-display text-lg font-medium text-foreground">{v.title}</h4>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    <section className="section-padding bg-background overflow-hidden">
      <div className="container max-w-3xl text-center">
        <SectionHeading title="Founder's Message" />
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: smoothEase }}
          className="text-xl md:text-2xl italic text-muted-foreground leading-relaxed font-light"
        >
          "We envision a world where no woman has to face violence alone. The Hevel Foundation exists to make that vision a reality — one community, one country, one life at a time."
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 font-medium text-foreground"
        >
          — Founder, Hevel Foundation
        </motion.p>
      </div>
    </section>

    <section className="section-padding bg-secondary text-secondary-foreground overflow-hidden">
      <div className="container max-w-3xl text-center">
        <SectionHeading title="Our Goals" subtitle="What we're working toward." light />
        <div className="space-y-6 text-left">
          {["Expand our global network of protection and support", "Launch community safe house programs", "Train local advocates and counselors worldwide", "Influence policy change for stronger legal protections", "Build awareness through education and campaigns"].map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: smoothEase }}
              whileHover={{ x: 6, transition: { duration: 0.2, type: "spring" } }}
              className="flex items-start gap-4 p-4 rounded-lg bg-secondary-foreground/5 border border-secondary-foreground/10 cursor-default"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary-foreground">{i + 1}</span>
              <p className="text-secondary-foreground/80">{g}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default AboutPage;
