import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { submitVolunteerRequest } from "@/lib/api";
import { Search, MessageSquare, Megaphone, Code, GraduationCap } from "lucide-react";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const smoothEase = [0.25, 0.46, 0.45, 0.94] as const;

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85, filter: "blur(4px)" },
  visible: (i: number) => ({
    opacity: 1, scale: 1, filter: "blur(0px)",
    transition: { delay: i * 0.08, duration: 0.5, ease: smoothEase },
  }),
};

const areas = [
  { icon: Search, title: "Pesquisa", desc: "Ajude a coletar dados, analisar tendências e produzir relatórios sobre violência contra mulheres." },
  { icon: MessageSquare, title: "Comunicação", desc: "Crie conteúdo, gerencie mídias sociais e construa campanhas de conscientização." },
  { icon: Megaphone, title: "Campanhas Sociais", desc: "Organize e execute campanhas de base em sua comunidade ou online." },
  { icon: Code, title: "Tecnologia", desc: "Construa ferramentas, aplicativos e plataformas que apoiem nossa missão e protejam sobreviventes." },
  { icon: GraduationCap, title: "Educação", desc: "Ensine workshops, desenvolva currículos e treine defensores comunitários." },
];

const VolunteerPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", area: "Pesquisa", motivation: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.motivation.trim()) {
      toast({ title: "Dados incompletos", description: "Por favor, preencha nome, e-mail e motivação.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await submitVolunteerRequest(form);
      setForm({ name: "", email: "", area: "Pesquisa", motivation: "" });
      toast({ title: "Inscrição enviada", description: "Obrigado pela vontade de ajudar. Entraremos em contato em breve.", variant: "default" });
    } catch {
      toast({ title: "Erro", description: "Não foi possível enviar sua inscrição. Tente novamente mais tarde.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="section-padding bg-primary overflow-hidden">
        <div className="container max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: smoothEase }}
          >
            <h1 className="font-display text-4xl md:text-6xl font-light text-primary-foreground tracking-wide">Voluntarie-se Conosco</h1>
            <p className="mt-6 text-lg text-primary-foreground/80 font-light">Suas habilidades, seu tempo, sua paixão — podem mudar vidas. Junte-se a nós para fazer a diferença.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background overflow-hidden">
        <div className="container max-w-4xl">
          <SectionHeading title="Por Que Voluntariar?" subtitle="Voluntariar-se com a Hevel Foundation significa juntar-se a uma comunidade de indivíduos dedicados trabalhando por um objetivo comum." />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto"
          >
            Seja você com uma hora por semana ou com disponibilidade para um engajamento maior, há um papel para você. Nossos voluntários trabalham remotamente e presencialmente, trazendo habilidades e perspectivas diversas para nossa missão.
          </motion.p>

          <motion.form onSubmit={handleSubmit} className="p-8 rounded-xl border border-border bg-card space-y-6 mb-12">
            <h3 className="font-display text-2xl font-medium text-foreground">Candidate-se como voluntário</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">Nome</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="seu@email.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">Área de interesse</label>
              <select
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none"
              >
                {areas.map((area) => (
                  <option key={area.title} value={area.title}>{area.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-card-foreground mb-2">Por que você quer ser voluntário?</label>
              <textarea
                rows={4}
                value={form.motivation}
                onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none resize-none"
                placeholder="Conte-nos sobre suas habilidades e disponibilidade"
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>{loading ? "Enviando..." : "Enviar candidatura"}</Button>
          </motion.form>
        </div>
      </section>

      <section className="section-padding bg-warm overflow-hidden">
        <div className="container">
          <SectionHeading title="Áreas para Contribuir" subtitle="Encontre seu lugar em nossa missão." />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {areas.map((a, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -8, boxShadow: "0 25px 50px -12px hsl(271 56% 40% / 0.15)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="p-8 rounded-xl bg-background border border-border text-center cursor-default"
              >
                <motion.div
                  className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1, transition: { duration: 0.5 } }}
                >
                  <a.icon className="h-7 w-7 text-primary" />
                </motion.div>
                <h3 className="font-display text-xl font-medium text-foreground">{a.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{a.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center mt-12"
          >
            <motion.div whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
              <Link to="/contact">
                <Button size="lg" className="text-base px-10">Candidate-se para Voluntariar</Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default VolunteerPage;
