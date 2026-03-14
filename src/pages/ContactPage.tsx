import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import { Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { sendContactMessage } from "@/lib/api";

const ContactPage = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Dados insuficientes", description: "Preencha nome, email e mensagem.", variant: "destructive" });
      return;
    }

    setLoading(true);

    try {
      await sendContactMessage(form);
      setForm({ name: "", email: "", subject: "", message: "" });
      toast({ title: "Mensagem enviada", description: "Obrigado! Entraremos em contato em breve.", variant: "default" });
    } catch (error) {
      toast({ title: "Erro ao enviar", description: "Não foi possível enviar sua mensagem, tente novamente.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="section-padding bg-warm">
        <div className="container max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-6xl font-light text-foreground tracking-wide">Contato</h1>
            <p className="mt-6 text-lg text-muted-foreground font-light">Adoraríamos ouvir de você. Entre em contato para saber mais, se voluntariar ou fazer parceria conosco.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
            <div>
              <h3 className="font-display text-2xl font-medium text-foreground mb-6">Entre em Contato</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a href="mailto:contact.hevelfoundation@gmail.com" className="text-sm text-primary hover:underline">contact.hevelfoundation@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Localização</p>
                    <p className="text-sm text-muted-foreground">Missão global — atuando em todo o mundo</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Redes Sociais</p>
                    <div className="flex gap-3 mt-1">
                      <a href="https://instagram.com/hevel.foundation" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Instagram</a>
                      <a href="https://twitter.com/hevelfoundation" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Twitter</a>
                      <a href="https://linkedin.com/company/hevelfoundation" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">LinkedIn</a>
                      <a href="https://facebook.com/hevelfoundation" target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">Facebook</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              onSubmit={handleSubmit} className="p-8 rounded-xl border border-border bg-card space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Nome</label>
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none" placeholder="seu@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">Assunto</label>
                <input type="text" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none" placeholder="Como podemos ajudar?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-card-foreground mb-2">Mensagem</label>
                <textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:outline-none resize-none" placeholder="Conte-nos mais..." />
              </div>
              <Button type="submit" size="lg" className="w-full" disabled={loading}>
                {loading ? "Enviando..." : "Enviar Mensagem"}
              </Button>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
