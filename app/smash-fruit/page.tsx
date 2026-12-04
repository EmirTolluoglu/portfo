"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Apple, ArrowLeft, Menu, Smartphone, X } from "lucide-react";

const IOS_URL = "https://testflight.apple.com/join/DB37FBDa";
const ANDROID_URL = "https://play.google.com/apps/testing/com.elyxia.cleansmash";
const REDIRECT_SECONDS = 5;

type Platform = "ios" | "android" | "other";

const noopSubscribe = () => () => {};

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  // iPadOS masaüstü UA ile gelir
  if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return "ios";
  return "other";
}

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#awards", label: "Awards" },
  { href: "/#contact", label: "Contact" },
];

export default function SmashFruitBeta() {
  // Sunucuda null, tarayıcıda telefon türü
  const platform = useSyncExternalStore<Platform | null>(noopSubscribe, detectPlatform, () => null);
  const [elapsed, setElapsed] = useState(0);
  const [cancelled, setCancelled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const autoRedirect = platform === "ios" || platform === "android";
  const countdown = autoRedirect && !cancelled ? Math.max(0, REDIRECT_SECONDS - elapsed) : null;

  useEffect(() => {
    if (!autoRedirect || cancelled) return;
    const target = platform === "ios" ? IOS_URL : ANDROID_URL;
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setElapsed(n);
      if (n >= REDIRECT_SECONDS) {
        clearInterval(t);
        window.location.href = target;
      }
    }, 1000);
    return () => clearInterval(t);
  }, [autoRedirect, cancelled, platform]);

  const cancelRedirect = () => setCancelled(true);

  const primary: Platform = platform === "android" ? "android" : "ios";
  const stores = {
    ios: {
      url: IOS_URL,
      label: "iPhone'a indir",
      sub: "TestFlight ile",
      icon: <Apple size={22} />,
    },
    android: {
      url: ANDROID_URL,
      label: "Android'e indir",
      sub: "Google Play beta",
      icon: <Smartphone size={22} />,
    },
  } as const;
  const order: ("ios" | "android")[] =
    platform === "other" || platform === null ? ["ios", "android"] : [primary, primary === "ios" ? "android" : "ios"];

  return (
    <div className="min-h-screen bg-[#050505] text-[#f0f0f5] font-sans overflow-x-hidden selection:bg-cyan-500/30 flex flex-col">
      {/* Arka plan */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.03) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      <div className="fixed -top-[200px] -left-[200px] w-[500px] h-[500px] rounded-full bg-[#00f0ff] blur-[120px] opacity-[0.12] pointer-events-none z-0" />
      <div className="fixed -bottom-[200px] -right-[200px] w-[500px] h-[500px] rounded-full bg-[#ff4d6d] blur-[120px] opacity-[0.14] pointer-events-none z-0" />

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-[rgba(0,240,255,0.1)] backdrop-blur-xl bg-[rgba(5,5,5,0.8)]">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3" aria-label="Ana sayfa">
            <Image src="/emir.png" alt="Emir Tolluoğlu" width={48} height={48} />
            <span className="font-semibold text-sm tracking-wide text-[#8892b0]">Emir Tolluoğlu</span>
          </Link>
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menü"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-[#8892b0] hover:text-[#00f0ff] transition-colors">
              Home
            </Link>
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[#8892b0] hover:text-[#00f0ff] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        {mobileOpen && (
          <div className="lg:hidden px-6 pb-4 space-y-3">
            <Link href="/" className="block text-sm font-medium text-[#8892b0] hover:text-[#00f0ff]">
              Home
            </Link>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="block text-sm font-medium text-[#8892b0] hover:text-[#00f0ff]">
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* İçerik */}
      <main className="relative z-10 flex-1 pt-24 pb-12">
        <div className="mx-auto w-full max-w-md px-5">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#ff4d6d]/40 via-[#ffb703]/25 to-[#00f0ff]/30 blur-2xl" />
              <Image
                src="/smash-fruit/icon.png"
                alt="Smash Fruit"
                width={128}
                height={128}
                priority
                className="relative rounded-[28px] shadow-[0_20px_60px_rgba(255,77,109,0.25)]"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(0,240,255,0.15)] bg-[rgba(15,15,25,0.6)] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse" />
              <span className="text-[#00f0ff] text-xs font-semibold tracking-widest uppercase">Beta Test</span>
            </div>

            <h1 className="font-bold text-4xl mb-3">
              Smash{" "}
              <span className="bg-gradient-to-r from-[#ff4d6d] via-[#ffb703] to-[#00f0ff] bg-clip-text text-transparent">
                Fruit
              </span>
            </h1>
            <p className="text-[#8892b0] text-base leading-relaxed mb-8">
              Yaptığım oyunun beta testine hoş geldin! Topu fırlat, meyveleri parçala, sıralamada yüksel. Telefonuna
              uygun butona bas, gerisi kolay.
            </p>
          </div>

          {/* Otomatik yönlendirme */}
          {platform && platform !== "other" && countdown !== null && (
            <div className="mb-5 rounded-2xl border border-[rgba(0,240,255,0.2)] bg-[rgba(0,240,255,0.06)] p-4 text-center">
              <p className="text-sm text-[#f0f0f5]">
                {platform === "ios" ? "iPhone" : "Android"} algılandı.{" "}
                <span className="text-[#00f0ff] font-semibold">{countdown} sn</span> içinde beta sayfasına
                yönlendiriliyorsun…
              </p>
              <button
                onClick={cancelRedirect}
                className="mt-2 text-xs font-medium text-[#8892b0] underline underline-offset-4 hover:text-[#00f0ff]"
              >
                Bekle, önce siteye bakayım
              </button>
            </div>
          )}

          {/* Butonlar */}
          <div className="space-y-3">
            {order.map((key, i) => {
              const s = stores[key];
              const isPrimary = platform !== "other" && platform !== null ? i === 0 : true;
              return (
                <a
                  key={key}
                  href={s.url}
                  rel="noopener noreferrer"
                  className={
                    isPrimary
                      ? "flex items-center gap-4 w-full rounded-2xl px-5 py-4 bg-gradient-to-r from-[#00f0ff] to-[#8b5cf6] text-[#050505] font-semibold transition-all active:scale-[0.98] hover:shadow-[0_20px_60px_rgba(0,240,255,0.3)]"
                      : "flex items-center gap-4 w-full rounded-2xl px-5 py-3 border border-[rgba(0,240,255,0.15)] bg-[rgba(15,15,25,0.6)] text-[#8892b0] font-medium transition-all hover:border-[#00f0ff] hover:text-[#00f0ff]"
                  }
                >
                  {s.icon}
                  <span className="flex flex-col text-left leading-tight">
                    <span className={isPrimary ? "text-lg" : "text-sm"}>
                      {!isPrimary && platform !== "other" ? "Diğer telefon: " : ""}
                      {s.label}
                    </span>
                    <span className={isPrimary ? "text-xs opacity-70" : "text-xs opacity-60"}>{s.sub}</span>
                  </span>
                </a>
              );
            })}
          </div>

          {/* Nasıl yapılır */}
          <div className="mt-8 grid gap-3">
            <div className="rounded-2xl border border-[rgba(0,240,255,0.1)] bg-[rgba(15,15,25,0.6)] p-4">
              <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                <Apple size={16} className="text-[#00f0ff]" /> iPhone
              </div>
              <ol className="list-decimal list-inside text-[#8892b0] text-sm space-y-1">
                <li>Linke bas, TestFlight yüklü değilse önce onu App Store&apos;dan indir.</li>
                <li>Linke tekrar bas ve &quot;Kabul Et&quot; ile &quot;Yükle&quot;ye dokun.</li>
              </ol>
            </div>
            <div className="rounded-2xl border border-[rgba(0,240,255,0.1)] bg-[rgba(15,15,25,0.6)] p-4">
              <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                <Smartphone size={16} className="text-[#00f0ff]" /> Android
              </div>
              <ol className="list-decimal list-inside text-[#8892b0] text-sm space-y-1">
                <li>Telefondaki Google hesabınla linke gir.</li>
                <li>&quot;Test kullanıcısı ol&quot;a bas, sonra Play Store&apos;dan indir.</li>
                <li>Sayfa açılmazsa bana Gmail adresini gönder, listeye ekleyeyim.</li>
              </ol>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#8892b0] hover:text-[#00f0ff] transition-colors"
            >
              <ArrowLeft size={16} /> Siteme de göz at
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-[rgba(0,240,255,0.1)] text-center text-[#5a6478] text-sm relative z-10">
        <div className="container mx-auto px-6 space-y-2">
          <Link href="/" className="text-[#8892b0] hover:text-[#00f0ff] transition-colors">
            emirtolluoglu.com
          </Link>
          <p>© {new Date().getFullYear()} Emir Tolluoğlu · Elyxia Games</p>
        </div>
      </footer>
    </div>
  );
}
