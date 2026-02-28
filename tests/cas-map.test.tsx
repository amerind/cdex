import { describe, it, expect, beforeEach } from "vitest";
import { saveCasAnswers, storageKeys, type CasAnswers } from "@/lib/storage";

describe("CAS storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("CAS cevaplarını localStorage içine kaydeder", () => {
    const payload: CasAnswers = {
      worryTime: "Akşam",
      ruminationStyle: "Sürekli dönüyor",
      urgeResponse: "Telefonu açıyorum",
      attentionLock: "Can sıkıntısı",
      controlBelief: "Biraz",
      dangerBelief: "Yüksek"
    };

    saveCasAnswers(payload);

    const raw = localStorage.getItem(storageKeys.CAS_KEY);
    expect(raw).not.toBeNull();
    expect(JSON.parse(raw as string)).toEqual(payload);
  });
});
