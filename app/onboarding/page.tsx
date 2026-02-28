"use client";

import { useState } from "react";
import { CrisisNotice } from "@/components/CrisisNotice";
import { NavLinks } from "@/components/NavLinks";
import { saveProfile } from "@/lib/storage";

export default function OnboardingPage() {
  const [saved, setSaved] = useState(false);
  const [anonymous, setAnonymous] = useState(true);
  const [gamblingType, setGamblingType] = useState<"spor bahis" | "casino" | "slot" | "karma">("spor bahis");
  const [goal, setGoal] = useState<"tam bırakma" | "azaltma">("tam bırakma");
  const [triggers, setTriggers] = useState("maaş günü, yalnızlık");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ChangeMCT Onboarding</h1>
      <CrisisNotice />
      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Hızlı Profil</h2>
        <label className="flex items-center gap-2 text-sm">
          <input checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} type="checkbox" />
          Anonim kullanım (önerilen)
        </label>
        <label className="block text-sm">
          Kumar türü
          <select className="input mt-1" value={gamblingType} onChange={(e) => setGamblingType(e.target.value as typeof gamblingType)}>
            <option value="spor bahis">Spor bahis</option>
            <option value="casino">Casino</option>
            <option value="slot">Slot</option>
            <option value="karma">Karma</option>
          </select>
        </label>
        <label className="block text-sm">
          Hedef
          <select className="input mt-1" value={goal} onChange={(e) => setGoal(e.target.value as typeof goal)}>
            <option value="tam bırakma">Tam bırakma</option>
            <option value="azaltma">Azaltma</option>
          </select>
        </label>
        <label className="block text-sm">
          Tetikleyiciler (virgül ile)
          <input className="input mt-1" value={triggers} onChange={(e) => setTriggers(e.target.value)} />
        </label>
        <button
          className="btn"
          onClick={() => {
            saveProfile({
              anonymous,
              gamblingType,
              goal,
              triggers: triggers.split(",").map((t) => t.trim()).filter(Boolean)
            });
            setSaved(true);
          }}
        >
          Profili Kaydet
        </button>
        {saved && <p className="text-sm text-emerald-300">Profil kaydedildi.</p>}
      </section>
      <NavLinks />
    </div>
  );
}
