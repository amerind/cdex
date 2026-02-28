export type Profile = {
  gamblingType: "spor bahis" | "casino" | "slot" | "karma";
  goal: "tam bırakma" | "azaltma";
  triggers: string[];
  anonymous: boolean;
};

export type CasAnswers = {
  worryTime: string;
  ruminationStyle: string;
  urgeResponse: string;
  attentionLock: string;
  controlBelief: string;
  dangerBelief: string;
};

const PROFILE_KEY = "changemct_profile";
const CAS_KEY = "changemct_cas_answers";

export function saveProfile(profile: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProfile(): Profile | null {
  const raw = localStorage.getItem(PROFILE_KEY);
  return raw ? (JSON.parse(raw) as Profile) : null;
}

export function saveCasAnswers(answers: CasAnswers) {
  localStorage.setItem(CAS_KEY, JSON.stringify(answers));
}

export function loadCasAnswers(): CasAnswers | null {
  const raw = localStorage.getItem(CAS_KEY);
  return raw ? (JSON.parse(raw) as CasAnswers) : null;
}

export const storageKeys = {
  PROFILE_KEY,
  CAS_KEY
};
