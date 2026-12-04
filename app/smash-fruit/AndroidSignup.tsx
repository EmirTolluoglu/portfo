"use client";

import { Smartphone } from "lucide-react";

// Kapalı testin test kullanıcıları = bu Google Grubu (sahibi elyxiagames.ea@gmail.com). Herkes katılabilir; üye listesi ve konuşmalar gizli.
// Gruba katılan, aynı hesapla opt-in sayfasından "Test kullanıcısı ol" der.
const GROUP_URL = "https://groups.google.com/g/smashfruit-beta";
const OPTIN_URL = "https://play.google.com/apps/testing/com.elyxia.cleansmash";
const STORE_URL = "https://play.google.com/store/apps/details?id=com.elyxia.cleansmash";

const btn =
  "flex items-center gap-3 w-full rounded-xl px-4 py-3 font-semibold active:scale-[0.98] transition-all";
const primaryBtn = `${btn} bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#050505]`;
const secondaryBtn = `${btn} border border-[rgba(0,240,255,0.3)] text-[#f0f0f5] hover:border-[#00f0ff]`;

function Step({ n, href, label, hint, primary }: { n: number; href: string; label: string; hint: string; primary: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={primary ? primaryBtn : secondaryBtn}>
      <span
        className={`flex items-center justify-center w-7 h-7 rounded-full text-sm shrink-0 ${
          primary ? "bg-[#050505]/15" : "bg-[rgba(0,240,255,0.12)] text-[#00f0ff]"
        }`}
      >
        {n}
      </span>
      <span className="flex flex-col text-left leading-tight">
        <span>{label}</span>
        <span className="text-xs font-normal opacity-70">{hint}</span>
      </span>
    </a>
  );
}

export default function AndroidSignup({ primary }: { primary: boolean }) {
  const box = primary
    ? "rounded-2xl p-[1.5px] bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6]"
    : "rounded-2xl border border-[rgba(0,240,255,0.15)]";

  return (
    <div className={box}>
      <div className="rounded-2xl bg-[#0b0b14] p-5">
        <div className="flex items-center gap-3 mb-4">
          <Smartphone size={22} className="text-[#00f0ff]" />
          <div className="leading-tight">
            <div className={primary ? "text-lg font-semibold" : "text-sm font-medium"}>
              {primary ? "" : "Diğer telefon: "}Android&apos;e indir
            </div>
            <div className="text-xs text-[#8892b0]">Google Play beta · 3 adım</div>
          </div>
        </div>
        <div className="space-y-3">
          <Step n={1} href={GROUP_URL} label="Beta grubuna katıl" hint={"\"Gruba katıl\"a bas"} primary={primary} />
          <Step n={2} href={OPTIN_URL} label="Test kullanıcısı ol" hint="Aynı Google hesabıyla onayla" primary={false} />
          <Step n={3} href={STORE_URL} label="Play Store'dan indir" hint="Smash Fruit sayfasında Yükle'ye bas" primary={false} />
        </div>
      </div>
    </div>
  );
}
