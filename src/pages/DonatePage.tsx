import { type FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { useToast } from "@/hooks/use-toast";
import { submitDonation } from "@/lib/api";
import { Heart, Users, Handshake, DollarSign } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const DonatePage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", amount: "50", method: "Stripe", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.amount) {
      toast({ title: "Dados faltando", description: "Por favor, preencha nome, email e valor da doação.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await submitDonation({ name: form.name, email: form.email, amount: Number(form.amount), method: form.method, message: form.message });
      setForm({ name: "", email: "", amount: "50", method: "Stripe", message: "" });
      toast({ title: "Doação preparada", description: "Obrigado! Um link de pagamento simulado foi gerado.", variant: "default" });
    } catch {
      toast({ title: "Erro", description: "Não foi possível processar sua doação no momento.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="section-padding bg-primary">
        <div className="container max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Heart className="h-12 w-12 text-primary-foreground mx-auto mb-6" />
            <h1 className="font-display text-4xl md:text-6xl font-light text-primary-foreground tracking-wide">Support Our Mission</h1>
            <p className="mt-6 text-lg text-primary-foreground/80 font-light">Every contribution — no matter the size — helps us protect women, support survivors, and build a safer world.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container max-w-3xl text-center">
          <SectionHeading title="How You Can Help" subtitle="There are many ways to support the Hevel Foundation." />
          <p className="text-muted-foreground mb-12">
            We are building our donation and support infrastructure. In the meantime, you can reach out directly to learn how to contribute to our mission.
          </p>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container max-w-2xl mx-auto">
          <SectionHeading title="Donation Form" subtitle="Use this mock gateway for demo purposes." />
          <form onSubmit={handleSubmit} className="p-8 rounded-xl border border-border bg-background space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Nome</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm"
                  placeholder="seu@email.com"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-2">Valor (USD)</label>
                <input
                  type="number"
                  min={1}
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-muted-foreground mb-2">Método</label>
                <select
                  value={form.method}
                  onChange={(e) => setForm({ ...form, method: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm"
                >
                  <option value="Stripe">Stripe</option>
                  <option value="PayPal">PayPal</option>
                  <option value="MercadoPago">MercadoPago</option>
                  <option value="Pix">Pix</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-2">Mensagem (opcional)</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm resize-none"
                rows={4}
                placeholder="Deseja deixar uma mensagem?"
              />
            </div>
            <Button type="submit" size="lg" className="w-full" disabled={loading}>{loading ? "Processando..." : "Doar agora"}</Button>
          </form>
        </div>
      </section>

      <section className="section-padding bg-warm">
        <div className="container">
          <SectionHeading title="Ways to Support" subtitle="Beyond financial donations, there are many ways to make a difference." />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: DollarSign, title: "Donate", desc: "Financial contributions help fund our programs and operations." },
              { icon: Users, title: "Volunteer", desc: "Share your skills and time to support our mission.", link: "/volunteer" },
              { icon: Handshake, title: "Partner", desc: "Organizations can partner with us for greater collective impact.", link: "/contact" },
            ].map((w, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} custom={i}
                className="p-8 rounded-xl bg-background border border-border text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <w.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-medium text-foreground">{w.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{w.desc}</p>
                {w.link && <Link to={w.link}><Button variant="outline" className="mt-4">Learn More</Button></Link>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-light tracking-wide">Every Action Counts</h2>
            <p className="mt-4 text-primary-foreground/70 max-w-2xl mx-auto font-light">Join us in creating a real difference in the lives of women worldwide.</p>
            <Link to="/contact"><Button size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">Get in Touch</Button></Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DonatePage;
