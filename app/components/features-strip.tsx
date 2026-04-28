import { BadgeCheck, Box, Leaf, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "EKOLOGICZNE",
    description: "Biodegradowalne materiały",
    icon: Leaf,
  },
  {
    title: "PERSONALIZACJA",
    description: "Twoje logo na opakowaniach",
    icon: BadgeCheck,
  },
  {
    title: "SZYBKA REALIZACJA",
    description: "Produkcja od 500 szt. Krótkie terminy",
    icon: Box,
  },
  {
    title: "ZGODNE Z NORMAMI",
    description: "Potwierdzony certyfikat CE",
    icon: ShieldCheck,
  },
];

export function FeaturesStrip() {
  return (
    <section className="mx-auto mt-0 w-full max-w-6xl border-x border-black/10 bg-[#f9f8f6] py-4 md:hidden">
      <div className="flex flex-wrap md:flex-nowrap">
        {features.map((feature, index) => (
          <article
            key={feature.title}
            className={`flex w-1/2 flex-col items-center px-2 py-3 text-center md:w-1/4 md:px-6 md:py-7 ${
              index < features.length - 1 ? "md:border-r md:border-black/10" : ""
            }`}
          >
            <feature.icon
              className="h-6 w-6 text-[#8b8b8b] md:h-8 md:w-8"
              strokeWidth={1.75}
            />
            <h3 className="mt-2.5 text-[12px] font-semibold tracking-tight text-[#2a1b0f] md:mt-3 md:text-[22px]">
              {feature.title}
            </h3>
            <p className="mt-1.5 max-w-[16ch] text-[11px] leading-tight text-black/75 md:mt-2 md:max-w-[24ch] md:text-lg">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
