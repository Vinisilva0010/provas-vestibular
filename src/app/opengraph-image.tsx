import { ogCard, ogSize } from "@/lib/og-card";

export const alt = "Provas para entrar na faculdade: datas, editais e planos de estudo";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    kicker: "Enem, vestibulares e provas militares",
    title: "Datas, editais e planos de estudo",
    titleSize: 80,
    lines: ["Com o link oficial de cada informação."],
  });
}
