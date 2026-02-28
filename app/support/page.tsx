import { CrisisNotice } from "@/components/CrisisNotice";
import { NavLinks } from "@/components/NavLinks";

export default function SupportPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Destek & Kaynaklar</h1>
      <CrisisNotice />
      <section className="card text-sm">Profesyonel destek kaynak listesi sonraki sprintte genişletilecek.</section>
      <NavLinks />
    </div>
  );
}
