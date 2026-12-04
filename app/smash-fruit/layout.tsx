import type { Metadata } from "next";

// Gizli beta sayfası: ana sayfadan link yok, sitemap'te yok, arama motorlarına kapalı.
export const metadata: Metadata = {
  title: "Smash Fruit Beta | Emir Tolluoğlu",
  description: "Smash Fruit beta testine katıl: iPhone için TestFlight, Android için Google Play.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
  alternates: { canonical: null },
  openGraph: {
    title: "Smash Fruit Beta 🍉",
    description: "Oyunumun beta testine katıl! iPhone ve Android linki içeride.",
    url: "https://emirtolluoglu.com/smash-fruit",
    siteName: "Emir Tolluoğlu",
    images: [{ url: "/smash-fruit/icon.png", width: 256, height: 256, alt: "Smash Fruit" }],
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Smash Fruit Beta 🍉",
    description: "Oyunumun beta testine katıl! iPhone ve Android linki içeride.",
    images: ["/smash-fruit/icon.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
