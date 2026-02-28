"use client";

import { useState } from "react";
import { NavLinks } from "@/components/NavLinks";
import { saveCasAnswers, type CasAnswers } from "@/lib/storage";

const initialAnswers: CasAnswers = {
  worryTime: "",
  ruminationStyle: "",
  urgeResponse: "",
  attentionLock: "",
  controlBelief: "",
  dangerBelief: ""
};

const questions: { key: keyof CasAnswers; label: string }[] = [
  { key: "worryTime", label: "Kumarla ilgili düşünceler gününde en çok ne zaman yoğunlaşıyor?" },
  { key: "ruminationStyle", label: "Aklına düşünce geldiğinde zihninde ne kadar dönüp duruyor?" },
  { key: "urgeResponse", label: "Dürtü geldiğinde ilk verdiğin tepki nedir?" },
  { key: "attentionLock", label: "Dikkatin en çok hangi tetikleyicide kilitleniyor?" },
  { key: "controlBelief", label: "“Bu düşünceleri kontrol etmek için kumar düşünmeliyim” inancın var mı?" },
  { key: "dangerBelief", label: "“Bu dürtü gelirse dayanamayacağım” düşüncesi ne kadar güçlü?" }
];

export default function CasMapPage() {
  const [answers, setAnswers] = useState<CasAnswers>(initialAnswers);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">CAS Haritam (3 dk)</h1>
      <form
        className="card space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          saveCasAnswers(answers);
          setSubmitted(true);
        }}
      >
        {questions.map((q) => (
          <label className="block text-sm" key={q.key}>
            {q.label}
            <textarea
              className="input mt-1 min-h-20"
              required
              value={answers[q.key]}
              onChange={(e) => setAnswers((prev) => ({ ...prev, [q.key]: e.target.value }))}
            />
          </label>
        ))}
        <button className="btn" type="submit">
          CAS Haritamı Oluştur
        </button>
      </form>
      {submitted && (
        <section className="card">
          <h2 className="text-lg font-semibold">Kişisel CAS Döngü Kartın (Taslak)</h2>
          <p className="text-sm text-slate-300">
            Tetikleyici → Tehdit/yarar inancı → Ruminasyon/endişe → Dürtü artışı → Geçici rahatlama arayışı.
            Bir sonraki sprintte görselleştirme eklenecek.
          </p>
        </section>
      )}
      <NavLinks />
    </div>
  );
}
