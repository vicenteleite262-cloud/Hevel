import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import hevelLogo from "@/assets/hevel-logo.png";

const navLinks = [
  { label: "Início", path: "/" },
  { label: "Sobre", path: "/about" },
  { label: "Programas", path: "/programs" },
  { label: "Campanhas", path: "/campaigns" },
  { label: "Pesquisa", path: "/research" },
  { label: "Notícias", path: "/news" },
  { label: "Voluntariado", path: "/volunteer" },
  { label: "Transparência", path: "/transparency" },
  { label: "Contato", path: "/contact" },
  { label: "Admin", path: "/admin/login" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2">
          <img src={hevelLogo} alt="Hevel Foundation" className="h-10 w-10 rounded-md object-cover" />
          <div className="hidden sm:block">
            <span className="font-display text-lg font-medium text-foreground leading-none tracking-wide">Hevel Foundation</span>
            <span className="block text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-light">Proteção Global para Mulheres</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 text-sm font-light rounded-md transition-colors tracking-wide ${
                location.pathname === link.path
                  ? "text-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/donate">
            <Button size="sm" className="hidden md:inline-flex">Doar</Button>
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Alternar menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 text-sm font-light rounded-md transition-colors tracking-wide ${
                  location.pathname === link.path
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/donate" onClick={() => setOpen(false)}>
              <Button className="w-full mt-2">Doar</Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
