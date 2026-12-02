"use client";

import { useState } from "react";
import { site } from "@/config/site";
import ThemeToggle from "./ThemeToggle";
import { Close, Menu } from "./icons";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#projetos", label: "Projetos" },
  { href: "#processo", label: "Como funciona" },
];

export function Logo() {
  const [name, tld] = site.brand.split(".");
  return (
    <a href="#topo" className="logo">
      <span className="logo__mark" aria-hidden>
        T
      </span>
      <span>
        {name}
        <span className="logo__dot">.</span>
        {tld}
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header__in">
        <Logo />
        <nav className="nav" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-a">
              {l.label}
            </a>
          ))}
          <ThemeToggle />
          <a href="#diagnostico" className="btn btn-p btn-sm">
            Pedir orçamento
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </nav>
      </div>
      <nav id="menu-celular" className="mmenu" hidden={!open} aria-label="Menu">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="mnav" onClick={close}>
            {l.label}
          </a>
        ))}
        <a href="#diagnostico" className="btn btn-a" onClick={close}>
          Pedir orçamento
        </a>
      </nav>
    </header>
  );
}
