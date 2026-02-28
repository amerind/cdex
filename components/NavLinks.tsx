import Link from "next/link";

const routes = [
  ["/onboarding", "Onboarding"],
  ["/cas-map", "CAS Haritam"],
  ["/urge", "URGE/SOS"],
  ["/dashboard", "Dashboard"],
  ["/support", "Destek"],
  ["/block-help", "Bloklama Kur"]
] as const;

export function NavLinks() {
  return (
    <nav className="card">
      <ul className="grid grid-cols-2 gap-2 text-sm">
        {routes.map(([href, label]) => (
          <li key={href}>
            <Link className="block rounded-md bg-slate-800 px-2 py-1 text-center" href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
