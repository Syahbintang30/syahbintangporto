import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/Loader";
import { PillNav } from "@/components/PillNav";
import { RestrictedProvider } from "@/components/ProjectVisual";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeToggle } from "@/components/ThemeToggle";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Syah Bintang · Software Engineer",
  description:
    "Software Engineer building software around real business needs. ERP, HRIS, and Web3 systems, from business requirements to backend, database, and user-facing features.",
  metadataBase: new URL("https://syahbintang.site"),
  openGraph: { title: "Syah Bintang · Software Engineer", images: ["/syahbintang.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="is-loading" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var q=new URLSearchParams(location.search).get("theme"),t=q||localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <noscript>
          <style>{`.loader{display:none!important}html.is-loading .reveal,html.is-loading .card-in{animation-play-state:running!important}`}</style>
        </noscript>
        <Loader />
        <div className="stardust pointer-events-none fixed inset-0 -z-20" aria-hidden />
        <RestrictedProvider>
          <SmoothScroll />
          <ThemeToggle />
          <PillNav />
          {children}
        </RestrictedProvider>
      </body>
    </html>
  );
}
