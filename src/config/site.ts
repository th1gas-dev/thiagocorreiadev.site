/**
 * Dados de contato e identidade do site.
 * Campos vazios ("") escondem automaticamente o item correspondente na página.
 */
export const site = {
  brand: "thiagocorreia.dev",
  owner: "Thiago Correia",
  url: "https://thiagocorreiadev.com.br",
  city: "Vitória da Conquista · BA",

  /** Número com DDI e DDD, só dígitos. Ex.: "5577999999999" */
  whatsapp: "5577999316559",
  /** Usuário do Instagram, sem @. Ex.: "thiagocorreia.dev" */
  instagram: "",
  /** E-mail de contato. */
  email: "",
  /** CNPJ do MEI, exibido no rodapé. */
  cnpj: "",
  /** Foto da página de links, dentro de /public. Ex.: "/thiago.jpg" */
  photo: "/thiago.jpg",
};

export function waLink(text: string) {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export const instagramUrl = site.instagram
  ? `https://instagram.com/${site.instagram.replace(/^@/, "")}`
  : "";
