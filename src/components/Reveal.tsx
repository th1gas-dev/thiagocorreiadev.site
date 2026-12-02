"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type Variant = "up" | "mask" | "clip" | "glide" | "flip" | "left" | "right" | "stamp";

type Props = {
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  [key: string]: unknown;
};

/** Mostra o conteúdo com uma animação quando ele entra na tela. */
export default function Reveal({ as: Tag = "div", variant = "up", delay = 0, className = "", style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    // Com clip-path a área visível do próprio elemento começa zerada e o
    // observador nunca dispara; nesses casos observamos o elemento pai.
    const target = (variant === "clip" || variant === "mask") && el.parentElement ? el.parentElement : el;
    io.observe(target);
    return () => io.disconnect();
  }, [variant]);

  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant}${seen ? " in" : ""}${className ? " " + className : ""}`}
      style={{ ...style, ["--rd" as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
