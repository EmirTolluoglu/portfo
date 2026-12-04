"use client";

import { useState } from "react";
import { Check, Loader2, Smartphone } from "lucide-react";

// smash-beta Worker (backend-worker/src/beta): e-postayı kapalı teste tanımlı Google Grubuna ekler.
const SIGNUP_URL = "https://smash-beta.elyxiagames-ea.workers.dev/api/android-beta";
const FALLBACK_OPTIN = "https://play.google.com/apps/testing/com.elyxia.cleansmash";

type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; status: "added" | "pending" | "failed"; optin: string }
  | { kind: "error"; message: string };

export default function AndroidSignup({ primary }: { primary: boolean }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // bot tuzağı
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "sending" });
    try {
      const res = await fetch(SIGNUP_URL, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { status?: string; optin_url?: string; error?: string };
      if (!res.ok) {
        const message =
          data.error === "invalid_email"
            ? "Bu e-posta geçerli görünmüyor."
            : data.error === "rate_limited"
              ? "Çok fazla deneme oldu, biraz sonra tekrar dene."
              : "Bir şeyler ters gitti, tekrar dene.";
        setState({ kind: "error", message });
        return;
      }
      const status = data.status === "added" || data.status === "failed" ? data.status : "pending";
      setState({ kind: "done", status, optin: data.optin_url || FALLBACK_OPTIN });
    } catch {
      setState({ kind: "error", message: "Bağlantı hatası, tekrar dene." });
    }
  }

  const box = primary
    ? "rounded-2xl p-[1.5px] bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6]"
    : "rounded-2xl border border-[rgba(0,240,255,0.15)]";

  return (
    <div className={box}>
      <div className="rounded-2xl bg-[#0b0b14] p-5">
        <div className="flex items-center gap-3 mb-3">
          <Smartphone size={22} className="text-[#00f0ff]" />
          <div className="leading-tight">
            <div className={primary ? "text-lg font-semibold" : "text-sm font-medium"}>
              {primary ? "" : "Diğer telefon: "}Android&apos;e indir
            </div>
            <div className="text-xs text-[#8892b0]">Google Play beta</div>
          </div>
        </div>

        {state.kind === "done" && state.status !== "failed" ? (
          <div className="space-y-3">
            <div className="flex items-start gap-2 text-sm text-[#f0f0f5]">
              <Check size={18} className="text-[#00f0ff] mt-0.5 shrink-0" />
              {state.status === "added" ? (
                <span>Listeye eklendin! Şimdi aşağıdaki butona bas, aynı Google hesabıyla &quot;Test kullanıcısı ol&quot; de.</span>
              ) : (
                <span>
                  Kaydın alındı, birkaç dakika içinde listeye ekleniyorsun. Biraz sonra aşağıdaki butona bas ve aynı Google
                  hesabıyla &quot;Test kullanıcısı ol&quot; de.
                </span>
              )}
            </div>
            <a
              href={state.optin}
              rel="noopener noreferrer"
              className="flex items-center justify-center w-full rounded-xl px-5 py-3 bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#050505] font-semibold active:scale-[0.98] transition-all"
            >
              Test kullanıcısı ol
            </a>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <label htmlFor="beta-email" className="block text-sm text-[#8892b0]">
              Telefonundaki Google hesabının e-postasını yaz:
            </label>
            <input
              id="beta-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="ornek@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(0,240,255,0.2)] px-4 py-3 text-base text-[#f0f0f5] placeholder:text-[#5a6478] outline-none focus:border-[#00f0ff]"
            />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
            />
            {state.kind === "error" && <p className="text-sm text-[#ff4d6d]">{state.message}</p>}
            {state.kind === "done" && state.status === "failed" && (
              <p className="text-sm text-[#ff4d6d]">Bu e-posta bir Google hesabına ait değil gibi. Telefondaki Gmail adresini yaz.</p>
            )}
            <button
              type="submit"
              disabled={state.kind === "sending"}
              className="flex items-center justify-center gap-2 w-full rounded-xl px-5 py-3 bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#050505] font-semibold disabled:opacity-60 active:scale-[0.98] transition-all"
            >
              {state.kind === "sending" && <Loader2 size={18} className="animate-spin" />}
              Beta&apos;ya katıl
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
