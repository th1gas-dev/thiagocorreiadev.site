import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import { site } from "@/config/site";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.brand} — sites, landing pages e automações`,
  description:
    "Sites institucionais, landing pages, lojas virtuais e automações para empresas que querem vender e atender a qualquer hora. Vitória da Conquista · BA.",
  openGraph: {
    title: `${site.brand} — sua empresa vendendo e atendendo a qualquer hora`,
    description: "Sites, landing pages, e-commerce e automações sob medida.",
    url: site.url,
    siteName: site.brand,
    locale: "pt_BR",
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0D" },
  ],
};

// Aplica o tema salvo antes da primeira pintura, para não piscar.
const themeScript = `(function(){try{var t=localStorage.getItem('tema');if(t==='escuro'||t==='claro'){document.documentElement.dataset.theme=t}}catch(e){}document.documentElement.classList.add('js')})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="claro" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
