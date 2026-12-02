import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Diagnostico from "@/components/Diagnostico";
import { Bolt, Building, Cart, Chat, Flow, Quote, Target } from "@/components/icons";
import { automation, marquee, problems, projects, services, steps, testimonials, type ServiceIcon } from "@/content";
import { instagramUrl, site, waLink } from "@/config/site";

const serviceIcons: Record<ServiceIcon, React.ReactNode> = {
  building: <Building />,
  target: <Target />,
  cart: <Cart />,
  flow: <Flow />,
};

function Head({ kicker, title }: { kicker: string; title: string }) {
  return (
    <Reveal variant="mask" className="head">
      <p className="kicker">{kicker}</p>
      <h2 className="h2">{title}</h2>
    </Reveal>
  );
}

export default function Home() {
  const single = projects.length === 1;
  const [brandName, brandTld] = site.brand.split(".");

  return (
    <>
      <Header />
      <main>
        <Hero />

        <div className="marquee" aria-hidden>
          <div className="marquee__track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} style={{ display: "contents" }}>
                <span>{m}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Problema */}
        <section className="section">
          <div className="container">
            <Head kicker="Onde o cliente escapa" title="A venda raramente se perde no preço. Ela se perde na demora." />
            <div className="g3">
              {problems.map((p, i) => (
                <Reveal key={p.title} variant="clip" delay={i * 150} className="pcard">
                  <span className="num" aria-hidden>
                    0{i + 1}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="section services">
          <div className="container">
            <div className="services__head">
              <Reveal variant="mask" className="head">
                <p className="kicker">Serviços</p>
                <h2 className="h2">Do site à automação, um responsável só.</h2>
              </Reveal>
              <p>Contrate uma peça ou junte tudo num projeto. Sem precisar conversar com vários fornecedores.</p>
            </div>
            <div className="g3">
              {services.map((s, i) => (
                <Reveal key={s.title} as="article" variant="glide" delay={i * 150} className="scard">
                  <div className="scard__top">
                    <span className="sicon">{serviceIcons[s.icon]}</span>
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p className="scard__text">{s.text}</p>
                  <p className="scard__ideal">Ideal para: {s.ideal}</p>
                </Reveal>
              ))}

              <Reveal as="article" variant="clip" delay={450} className="scard sfeat">
                <div className="sfeat__text">
                  <div className="scard__top">
                    <span className="sicon">
                      <Flow />
                    </span>
                    <span>0{services.length + 1}</span>
                  </div>
                  <h3>{automation.title}</h3>
                  <p className="scard__text">{automation.text}</p>
                  <p className="scard__ideal">Ideal para: {automation.ideal}</p>
                </div>
                <div className="flow" aria-hidden>
                  <div className="flow__col">
                    <span className="flow__label">Quando</span>
                    {automation.triggers.map((t, i) => (
                      <span key={t} className="chp" style={{ ["--d" as string]: `${0.3 + i * 0.1}s` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="flow__line" />
                  <div className="flow__hub">
                    <Bolt />
                    Automação
                  </div>
                  <span className="flow__line" />
                  <div className="flow__col">
                    <span className="flow__label">Acontece</span>
                    {automation.actions.map((t, i) => (
                      <span key={t} className="chp" style={{ ["--d" as string]: `${0.8 + i * 0.1}s` }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Projetos */}
        {projects.length > 0 && (
          <section id="projetos" className="section">
            <div className="container">
              <Head kicker="Projetos" title="Coisas que já estão no ar." />
              <div className={single ? "" : "g3"}>
                {projects.map((p, i) => (
                  <Reveal key={p.title} as="article" variant="flip" delay={i * 150} className={`pj${single ? " pj--wide" : ""}`}>
                    <div className="pj__frame">
                      <div className="pj__bar">
                        <div className="dots">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                      {p.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="pj__shot" src={p.image} alt={`Tela do projeto ${p.title}`} />
                      ) : (
                        <div className="pj__cover">
                          <span>{p.kind}</span>
                          <b>{p.title}</b>
                        </div>
                      )}
                    </div>
                    <div className="pj__info">
                      <div className="pj__meta">
                        <span>{p.kind}</span>
                        <span>{p.year}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                      {p.href && (
                        <a className="lnk" href={p.href} target="_blank" rel="noopener noreferrer">
                          Ver projeto <span className="arr">→</span>
                        </a>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Como funciona */}
        <section id="processo" className="section process">
          <div className="container">
            <Head kicker="Como funciona" title="Do primeiro papo ao sistema rodando." />
            <ol className="steps g4">
              {steps.map((s, i) => (
                <Reveal key={s.title} as="li" variant="left" delay={i * 250} className="step">
                  <div className="step__top">
                    <span className="step__n">{i + 1}</span>
                    <span className="step__line" />
                  </div>
                  <div className="step__body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Depoimentos */}
        {testimonials.length > 0 && (
          <section className="section">
            <div className="container">
              <Head kicker="Quem já contratou" title="O que os clientes dizem." />
              <div className="g2">
                {testimonials.map((t, i) => (
                  <Reveal key={t.name} as="figure" variant={i % 2 ? "right" : "left"} delay={i * 130} className="tcard">
                    <Quote />
                    <blockquote>{t.quote}</blockquote>
                    <figcaption>
                      <strong>{t.name}</strong> · {t.role}
                    </figcaption>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Diagnóstico */}
        <section id="diagnostico" className="section diag">
          <div className="container diag__grid">
            <Reveal className="diag__intro">
              <p className="kicker">Diagnóstico grátis</p>
              <h2>Três perguntas para eu indicar por onde começar.</h2>
              <p>Leva menos de um minuto. As respostas vão direto para o meu WhatsApp e eu respondo pessoalmente.</p>
            </Reveal>
            <Reveal variant="stamp" delay={150}>
              <Diagnostico />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__in">
          <div className="footer__row">
            <span>
              © {new Date().getFullYear()} {site.brand} · Vitória da Conquista, BA
              {site.cnpj && ` · CNPJ ${site.cnpj}`}
            </span>
            <nav aria-label="Rodapé">
              <a href="#servicos">Serviços</a>
              {projects.length > 0 && <a href="#projetos">Projetos</a>}
              <a href="#diagnostico">Contato</a>
              {instagramUrl && (
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              )}
            </nav>
          </div>
          <div className="wordmark" aria-hidden>
            {brandName}
            <span>.</span>
            {brandTld}
          </div>
        </div>
      </footer>

      <a className="fab" href={waLink("Olá, Thiago! Vim pelo site.")} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
        <Chat size={26} />
      </a>
    </>
  );
}
