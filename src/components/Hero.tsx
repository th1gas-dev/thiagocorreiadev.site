"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { chats } from "@/content";
import { Arrow, Check, Lock } from "./icons";

const P1 = "Sua empresa vendendo e atendendo a ";
const HL = "qualquer hora";
const FULL = P1 + HL + ".";
const L1 = P1.length;
const LH = HL.length;
const TOTAL = FULL.length;

const d = (s: number) => ({ ["--d" as string]: `${s}s` }) as CSSProperties;

export default function Hero() {
  const [typed, setTyped] = useState(TOTAL);
  const [scn, setScn] = useState(0);
  const [shown, setShown] = useState(chats[0].msgs.length);
  const [typing, setTyping] = useState(false);
  const [fading, setFading] = useState(false);
  const [siteOn, setSiteOn] = useState(true);
  const [curGo, setCurGo] = useState(false);
  const [clicked, setClicked] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms));
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene = 0;

    if (reduce) {
      const iv = window.setInterval(() => {
        scene = (scene + 1) % chats.length;
        setScn(scene);
        setShown(chats[scene].msgs.length);
      }, 6000);
      return () => window.clearInterval(iv);
    }

    // Título digitado
    let n = 0;
    setTyped(0);
    const typeStep = () => {
      n += 1;
      setTyped(n);
      if (n < TOTAL) later(typeStep, 34 + Math.random() * 34 + (FULL.charAt(n - 1) === " " ? 60 : 0));
    };
    later(typeStep, 650);

    // Site simulado + conversa
    let count = 0;
    const stepChat = () => {
      const msgs = chats[scene].msgs;
      const i = count;
      if (i < msgs.length) {
        if (msgs[i].out) {
          later(() => {
            setTyping(true);
            later(() => {
              count = i + 1;
              setTyping(false);
              setShown(i + 1);
              stepChat();
            }, 1200);
          }, 450);
        } else {
          later(() => {
            count = i + 1;
            setShown(i + 1);
            stepChat();
          }, i === 0 ? 350 : 1000);
        }
      } else {
        later(() => {
          setFading(true);
          setSiteOn(false);
          setCurGo(false);
          later(() => {
            scene = (scene + 1) % chats.length;
            count = 0;
            setScn(scene);
            setShown(0);
            setFading(false);
            startScene();
          }, 450);
        }, 3400);
      }
    };
    const startScene = () => {
      later(() => setSiteOn(true), 80);
      later(() => setCurGo(true), 1450);
      later(() => setClicked(true), 2500);
      later(() => {
        setClicked(false);
        stepChat();
      }, 2950);
    };

    setShown(0);
    setSiteOn(false);
    startScene();

    const list = timers.current;
    return () => list.forEach((t) => window.clearTimeout(t));
  }, []);

  const chat = chats[scn];
  const tn = Math.max(0, Math.min(TOTAL, typed));
  const hn = Math.max(0, Math.min(LH, tn - L1));
  const hlSize = (tn <= L1 ? 0 : Math.min(100, Math.round(((hn + 1.2) / LH) * 100))) + "%";
  const caret = <span className="caret" />;
  const done = tn >= TOTAL;

  return (
    <section id="topo" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="pill hin">
            <span className="pill__dot" />
            Vitória da Conquista · BA — agenda aberta
          </p>
          <h1 className="h1 hin" style={{ animationDelay: "90ms" }} aria-label={FULL}>
            <span aria-hidden>
              {P1.slice(0, Math.min(tn, L1))}
              {tn <= L1 && caret}
              <span className="ghost">{P1.slice(Math.min(tn, L1))}</span>
              <span className="nowrap">
                <span className="hl" style={{ backgroundSize: `${hlSize} 100%` }}>
                  {HL.slice(0, hn)}
                  {tn > L1 && tn < L1 + LH && caret}
                  <span className="ghost">{HL.slice(hn)}</span>
                </span>
                {done ? "." : ""}
                {tn >= L1 + LH && caret}
                <span className="ghost">{done ? "" : "."}</span>
              </span>
            </span>
          </h1>
          <p className="lead hin" style={{ animationDelay: "180ms" }}>
            Enquanto você cuida do negócio, seu site atrai clientes, o WhatsApp responde na hora e a venda não depende
            de você estar online.
          </p>
          <div className="ctas hin" style={{ animationDelay: "270ms" }}>
            <a href="#diagnostico" className="btn btn-p">
              Fazer diagnóstico grátis <Arrow />
            </a>
            <a href="#servicos" className="btn btn-o">
              Ver serviços
            </a>
          </div>
        </div>

        <div className="art hin" style={{ animationDelay: "200ms" }} aria-hidden>
          <div className={`browser site${siteOn ? " on" : ""}`}>
            <div className="browser__bar">
              <div className="dots">
                <span />
                <span />
                <span />
              </div>
              <span className="url">
                <Lock />
                {chat.url}
              </span>
              <span className="prog" />
            </div>
            <div className="page">
              <div className="page__nav">
                <span className="bar sk" style={{ ...d(0.05), width: 70, height: 10, background: "var(--ink)" }} />
                <div>
                  {[0.1, 0.15, 0.2].map((x) => (
                    <span key={x} className="bar sk" style={{ ...d(x), width: 38, height: 8, background: "var(--line)" }} />
                  ))}
                </div>
              </div>
              <span className="bar sk" style={{ ...d(0.25), marginTop: 18, width: "78%", height: 22, background: "var(--ink)" }} />
              <span className="bar sk" style={{ ...d(0.35), width: "56%", height: 22, background: "var(--ink)" }} />
              <span className="bar sk" style={{ ...d(0.45), width: "64%", height: 9, background: "var(--line)" }} />
              <span className={`page__btn skb${clicked ? " clicked" : ""}`} style={d(0.6)}>
                {chat.cta}
              </span>
              <div className="page__cards">
                {[0.7, 0.8, 0.9].map((x) => (
                  <span key={x} className="skc" style={d(x)} />
                ))}
              </div>
              <span className={`cur${curGo ? " go" : ""}${clicked ? " click" : ""}`}>
                <svg width="22" height="22" viewBox="0 0 24 24">
                  <path d="M4 3l16 7-7 2-3 7z" fill="var(--ink)" stroke="var(--bg)" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>

          <div className="phone">
            <span className="phone__notch" />
            <div className="phone__head">
              <span className="phone__av">{chat.initial}</span>
              <div className="phone__name">
                <b>{chat.name}</b>
                <span>online agora</span>
              </div>
            </div>
            <span className="phone__time">{chat.time}</span>
            <div className={`chat${fading ? " out" : ""}`}>
              {chat.msgs.slice(0, shown).map((m, i) => (
                <div key={`${scn}-${i}`} className={`bub ${m.out ? "me" : "in"}`}>
                  {m.t}
                </div>
              ))}
              {typing && (
                <div className="bub me typing">
                  <span className="tdot" />
                  <span className="tdot" />
                  <span className="tdot" />
                </div>
              )}
            </div>
            <div className="phone__input" />
          </div>

          {shown >= chat.msgs.length && !fading && (
            <div className="chip" key={`chip-${scn}`}>
              <span className="chip__ic">
                <Check color="#16A34A" />
              </span>
              <div>
                <strong>{chat.chip}</strong>
                <span>Sem você precisar responder</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
