import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const SiteFooter = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container section-padding">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-xl font-light mb-4 text-primary-foreground tracking-wide">Hevel Foundation</h3>
          <p className="text-sm text-secondary-foreground/70 leading-relaxed font-light">
            Protegendo mulheres. Apoiando sobreviventes. Construindo um mundo mais seguro. Trabalhamos globalmente para acabar com a violência contra mulheres e criar mudanças duradouras.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-medium uppercase tracking-[0.2em] mb-4 text-primary-foreground/80">Links Rápidos</h4>
          <ul className="space-y-2 text-sm text-secondary-foreground/70 font-light">
            {[{ l: "Sobre Nós", p: "/about" }, { l: "Programas", p: "/programs" }, { l: "Campanhas", p: "/campaigns" }, { l: "Pesquisa", p: "/research" }, { l: "Notícias", p: "/news" }].map(i => (
              <li key={i.p}><Link to={i.p} className="hover:text-primary-foreground transition-colors">{i.l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-medium uppercase tracking-[0.2em] mb-4 text-primary-foreground/80">Participe</h4>
          <ul className="space-y-2 text-sm text-secondary-foreground/70 font-light">
            {[{ l: "Voluntariar-se", p: "/volunteer" }, { l: "Doar", p: "/donate" }, { l: "Contato", p: "/contact" }, { l: "Transparência", p: "/transparency" }].map(i => (
              <li key={i.p}><Link to={i.p} className="hover:text-primary-foreground transition-colors">{i.l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-medium uppercase tracking-[0.2em] mb-4 text-primary-foreground/80">Conecte-se</h4>
          <div className="flex gap-4 text-sm text-secondary-foreground/70 font-light">
            <a href="https://instagram.com/hevel.foundation" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">Instagram</a>
            <a href="https://twitter.com/hevelfoundation" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">Twitter</a>
            <a href="https://linkedin.com/company/hevelfoundation" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">LinkedIn</a>
            <a href="https://facebook.com/hevelfoundation" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">Facebook</a>
          </div>
          <a href="mailto:contact.hevelfoundation@gmail.com" className="mt-4 text-sm text-secondary-foreground/70 font-light hover:text-primary-foreground transition-colors block">contact.hevelfoundation@gmail.com</a>
        </div>
      </div>
    </div>
    <div className="border-t border-secondary-foreground/10">
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between text-xs text-secondary-foreground/50 font-light">
        <p>© {new Date().getFullYear()} Hevel Foundation. Todos os direitos reservados.</p>
        <p className="flex items-center gap-1 mt-2 md:mt-0">Feito com <Heart size={12} className="text-primary" /> por um mundo mais seguro</p>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
