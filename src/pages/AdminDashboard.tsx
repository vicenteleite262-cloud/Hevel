import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { getAdminDonations, getAdminMessages, getAdminVolunteers } from "@/lib/api";

const AdminDashboard = () => {
  const [donations, setDonations] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("admin_token");

  useEffect(() => {
    if (!token) {
      navigate("/admin/login");
      return;
    }

    const fetchData = async () => {
      try {
        const donationsResponse = await getAdminDonations(token);
        const messagesResponse = await getAdminMessages(token);
        const volunteersResponse = await getAdminVolunteers(token);

        setDonations(donationsResponse.data || []);
        setMessages(messagesResponse.data || []);
        setVolunteers(volunteersResponse.data || []);
      } catch (error) {
        console.error(error);
        navigate("/admin/login");
      } finally {
        setLoading(false);
      }
    }; // fetch

    fetchData();
  }, [navigate, token]);

  const logout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  if (loading) {
    return <p className="pt-20 text-center">Carregando dashboard...</p>;
  }

  return (
    <div className="pt-20 pb-20">
      <section className="section-padding bg-background">
        <div className="container max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <SectionHeading title="Admin Dashboard" subtitle="Visão geral das atividades" />
            <Button variant="outline" onClick={logout}>Logout</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-xl border border-border bg-card">
              <p className="text-sm text-muted-foreground">Doações</p>
              <p className="text-3xl font-semibold">{donations.length}</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card">
              <p className="text-sm text-muted-foreground">Mensagens</p>
              <p className="text-3xl font-semibold">{messages.length}</p>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card">
              <p className="text-sm text-muted-foreground">Voluntários</p>
              <p className="text-3xl font-semibold">{volunteers.length}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="font-medium">Últimas doações</h3>
              <ul className="mt-2 space-y-2 text-xs text-muted-foreground">
                {donations.slice(0, 4).map((d) => (
                  <li key={d.id}>{d.name} • {d.amount} • {d.status}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="font-medium">Últimas mensagens</h3>
              <ul className="mt-2 space-y-2 text-xs text-muted-foreground">
                {messages.slice(0, 4).map((m) => (
                  <li key={m.id}>{m.name} • {m.email}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl border border-border bg-card">
              <h3 className="font-medium">Últimos voluntários</h3>
              <ul className="mt-2 space-y-2 text-xs text-muted-foreground">
                {volunteers.slice(0, 4).map((v) => (
                  <li key={v.id}>{v.name} • {v.area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
