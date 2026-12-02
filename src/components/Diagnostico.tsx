"use client";

import { useState } from "react";
import { deadlines, needs } from "@/content";
import { waLink } from "@/config/site";
import { Chat } from "./icons";

export default function Diagnostico() {
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState<string | null>(null);
  const [prazo, setPrazo] = useState<string | null>(null);
  const [nome, setNome] = useState("");
  const [msg, setMsg] = useState("");

  const text =
    "Olá, Thiago! Fiz o diagnóstico no site." +
    `\nNome: ${nome || "-"}` +
    `\nPreciso de: ${need || "-"}` +
    `\nPrazo: ${prazo || "-"}` +
    `\nSobre a empresa: ${msg || "-"}`;

  const back = () => setStep(Math.max(0, step - 1));

  return (
    <div className="form">
      <div className="form__top">
        <span>Etapa {step + 1} de 3</span>
        <div className="form__bars" aria-hidden>
          <span className="on" />
          <span className={step >= 1 ? "on" : ""} />
          <span className={step >= 2 ? "on" : ""} />
        </div>
      </div>

      {step === 0 && (
        <div className="form__step">
          <h3>O que sua empresa precisa agora?</h3>
          {needs.map((n) => (
            <button
              key={n}
              type="button"
              className={`opt${need === n ? " sel" : ""}`}
              onClick={() => {
                setNeed(n);
                setStep(1);
              }}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {step === 1 && (
        <div className="form__step">
          <h3>Para quando você quer isso funcionando?</h3>
          {deadlines.map((p) => (
            <button
              key={p}
              type="button"
              className={`opt${prazo === p ? " sel" : ""}`}
              onClick={() => {
                setPrazo(p);
                setStep(2);
              }}
            >
              {p}
            </button>
          ))}
          <button type="button" className="back" onClick={back}>
            ← Voltar
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="form__step">
          <h3>Conte um pouco sobre a sua empresa</h3>
          <label htmlFor="dg-nome">Seu nome</label>
          <input id="dg-nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como posso te chamar?" autoComplete="name" />
          <label htmlFor="dg-msg">O que você vende e para quem?</label>
          <textarea id="dg-msg" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Ex.: loja de roupas, vendo pelo Instagram e WhatsApp" />
          <a href={waLink(text)} target="_blank" rel="noopener noreferrer" className="btn btn-p" style={{ marginTop: 6 }}>
            <Chat /> Enviar no WhatsApp
          </a>
          <button type="button" className="back" onClick={back}>
            ← Voltar
          </button>
        </div>
      )}
    </div>
  );
}
