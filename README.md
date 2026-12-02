# thiagocorreia.dev

Site de serviços de **Thiago Correia**: sites institucionais, landing pages, e-commerce e automações sob medida para empresas de Vitória da Conquista (BA) e região.

🔗 **[thiagocorreiadev.com.br](https://thiagocorreiadev.com.br)** · página da bio: **[/links](https://thiagocorreiadev.com.br/links)**

## Destaques

- **Título digitado** com cursor piscando e marca-texto que acompanha a digitação.
- **Site simulado + conversa no WhatsApp** animados e sincronizados: a página monta, o cursor clica no botão e a conversa começa. São três cenários que se alternam (clínica, loja e curso).
- **Animações de entrada por rolagem** com `IntersectionObserver`, cada seção com um movimento próprio e sequência da esquerda para a direita nas linhas horizontais.
- **Tema claro e escuro**, salvo no navegador e aplicado antes da primeira pintura (sem piscar).
- **Diagnóstico em 3 etapas** que monta a mensagem e abre o WhatsApp.
- Respeita `prefers-reduced-motion`, navegação por teclado e leitores de tela.
- Páginas estáticas e fontes servidas pelo próprio site (sem chamadas ao Google Fonts).

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- CSS puro com variáveis (sem framework)
- Fontes: Inter e Space Grotesk via Fontsource
- Deploy na [Vercel](https://vercel.com)

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp, Instagram, e-mail, CNPJ e foto | `src/config/site.ts` |
| Textos, serviços, projetos, etapas, depoimentos e conversas animadas | `src/content.ts` |
| Estilos e animações | `src/app/globals.css` |
| Página principal | `src/app/page.tsx` |
| Página de links | `src/app/links/page.tsx` |

Campos vazios em `site.ts` escondem o item correspondente (por exemplo, sem Instagram o link não aparece). A seção de depoimentos só aparece quando `testimonials` tiver itens.
