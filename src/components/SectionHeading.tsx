import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

const lineVariants = {
  hidden: { width: 0, opacity: 0 },
  visible: { width: 64, opacity: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const SectionHeading = ({ title, subtitle, centered = true, light = false }: SectionHeadingProps) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}
  >
    <motion.div
      variants={lineVariants}
      className={`inline-block mb-4 h-1 rounded-full ${light ? "bg-accent" : "bg-primary"}`}
    />
    <motion.h2
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className={`font-display text-3xl md:text-4xl lg:text-5xl font-light tracking-wide ${light ? "text-primary-foreground" : "text-foreground"}`}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`mt-4 max-w-2xl text-lg font-light ${centered ? "mx-auto" : ""} ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}
      >
        {subtitle}
      </motion.p>
    )}
  </motion.div>
);

export default SectionHeading;
