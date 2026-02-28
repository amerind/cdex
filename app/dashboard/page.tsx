import { NavLinks } from "@/components/NavLinks";

export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <section className="card text-sm">Streak ve trend kartları sonraki sprintte detaylandırılacak.</section>
      <NavLinks />
    </div>
  );
}
