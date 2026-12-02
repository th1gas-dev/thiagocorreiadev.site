import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import { Camera, Chat, Corner, Mail, Pin } from "@/components/icons";
import { projects } from "@/content";
import { instagramUrl, site, waLink } from "@/config/site";

export const metadata: Metadata = {
  title: `Links — ${site.brand}`,
  description: "Sites e automações para empresas que querem vender mais.",
};

const links = [
  { n: "01", title: "Conheça o site", sub: "Todos os serviços num lugar só", href: "/" },
  { n: "02", title: "Sites, landing pages e lojas", sub: "Presença digital que vende", href: "/#servicos" },
  { n: "03", title: "Automações sob medida", sub: "Menos tarefa repetida no dia a dia", href: "/#servicos" },
  ...(projects.length ? [{ n: "04", title: "Portfólio", sub: "Projetos que já estão no ar", href: "/#projetos" }] : []),
];

export default function Links() {
  const [brandName, brandTld] = site.brand.split(".");
  const featured = projects[0];

  return (
    <main className="links">
      <div className="links__in">
        <div className="links__top">
          <ThemeToggle />
        </div>

        <div className="profile hin">
          <div className="avatar">
            <div className="avatar__ring">
              <div className="avatar__in">
                {site.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={site.photo} alt={site.owner} />
                ) : (
                  "T"
                )}
              </div>
            </div>
            <span className="avatar__on" aria-hidden />
          </div>
          <h1>
            {site.owner.split(" ")[0]}
            <span style={{ color: "var(--accent-text)" }}>.</span>
          </h1>
          <p>Sites e automações para empresas que querem vender mais.</p>
          <span className="loc">
            <Pin />
            {site.city}
          </span>
        </div>

        <nav className="lks hin" style={{ animationDelay: "140ms" }} aria-label="Links">
          <a className="lk lk--p" href={waLink("Olá, Thiago! Vim pelo Instagram e quero um diagnóstico.")} target="_blank" rel="noopener noreferrer">
            <span className="lk__n">
              <Chat size={22} />
            </span>
            <span className="lk__t">
              <strong>Diagnóstico grátis</strong>
              <span>Fale comigo no WhatsApp</span>
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
          {links.map((l) => (
            <a key={l.n} className="lk" href={l.href}>
              <span className="lk__n">{l.n}</span>
              <span className="lk__t">
                <strong>{l.title}</strong>
                <span>{l.sub}</span>
              </span>
              <Corner />
            </a>
          ))}
        </nav>

        {featured && (
          <a className="lk hin" href={featured.href || "/#projetos"} style={{ animationDelay: "280ms", flexDirection: "column", alignItems: "stretch", gap: 10 }}>
            <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)" }}>Projeto recente</span>
            <span className="lk__t">
              <strong>{featured.title}</strong>
              <span>{featured.text}</span>
            </span>
          </a>
        )}

        <div className="socials hin" style={{ animationDelay: "380ms" }}>
          {instagramUrl && (
            <a className="soc" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Camera />
            </a>
          )}
          <a className="soc" href={waLink("Olá, Thiago! Vim pelo Instagram.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <Chat size={20} />
          </a>
          {site.email && (
            <a className="soc" href={`mailto:${site.email}`} aria-label="E-mail">
              <Mail />
            </a>
          )}
        </div>

        <p className="links__brand">
          {brandName}
          <span>.</span>
          {brandTld}
        </p>
      </div>
    </main>
  );
}
