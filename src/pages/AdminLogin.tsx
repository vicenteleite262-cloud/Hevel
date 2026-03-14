import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { adminLogin } from "@/lib/api";

const AdminLogin = () => {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const toast = useToast().toast;
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await adminLogin(token);
      localStorage.setItem("admin_token", token);
      toast({ title: "Login bem-sucedido", description: "Você está autenticado como administrador." });
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Token inválido ou erro de conexão");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20">
      <section className="section-padding bg-background">
        <div className="container max-w-lg mx-auto">
          <SectionHeading title="Admin Login" subtitle="Entre com sua chave de administrador" />
          <form onSubmit={handleSubmit} className="mt-8 p-8 border border-border rounded-xl bg-card">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground">Admin token</label>
                <input
                  type="password"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground"
                  placeholder="Seu token de admin"
                />
              </div>
              {error && <p className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>{loading ? "Entrando..." : "Entrar"}</Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default AdminLogin;
