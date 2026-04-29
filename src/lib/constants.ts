import type { Category } from "./types";

export const CATEGORIES: Category[] = [
  {
    slug: "peliculas",
    name: "Películas",
    description: "Proteção solar, anti-vandalismo e segurança para os vidros",
    icon: "film",
  },
  {
    slug: "protecao-estetica",
    name: "Proteção e Estética",
    description: "Soleiras, frisos, para-barros, aerofólio e vitrificação",
    icon: "shield",
  },
  {
    slug: "porta-malas",
    name: "Porta-Malas",
    description: "Bagageiro, plataforma, cobertura e organizadores",
    icon: "box",
  },
  {
    slug: "interior-tecnologia",
    name: "Interior e Tecnologia",
    description: "Iluminação, tapetes, streaming box, subwoofer e anti-furto",
    icon: "chip",
  },
  {
    slug: "carregamento",
    name: "Carregamento",
    description: "Carregadores de parede para veículos elétricos",
    icon: "bolt",
  },
];

export const DEALER_WHATSAPP = "5511949796714";

export const CATEGORY_ORDER: Record<string, number> = {
  "porta-malas": 0,
  "interior-tecnologia": 1,
  "protecao-estetica": 2,
  "peliculas": 3,
  "carregamento": 4,
};
