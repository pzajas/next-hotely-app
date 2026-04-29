import { Award, Box, Leaf } from "lucide-react";
import Image from "next/image";
import { Button } from "./button";

const heroFeatures = [
  {
    title: "EKOLOGICZNE",
    description: "Biodegradowalne materiały",
    icon: Leaf,
  },
  {
    title: "PERSONALIZACJA",
    description: "Twoje logo na opakowaniach",
    icon: Award,
  },
  {
    title: "SZYBKA REALIZACJA",
    description: "Produkcja od 500 szt. Krótkie terminy",
    icon: Box,
  },
];

export function HeroBanner() {
  return (
    <section id="produkt" className="mx-auto w-full max-w-6xl bg-white">
      <div className="relative">
        <Image
          src="/images/HERO_MOBILE.png"
          alt="Hotely hero banner"
          width={640}
          height={620}
          priority
          className="h-[390px] w-full object-cover object-[62%_center] md:hidden"
        />
        <Image
          src="/images/HERO-WEB.png"
          alt="Hotely hero banner"
          width={640}
          height={620}
          priority
          className="hidden h-[520px] w-full object-cover object-right md:block"
        />

        <div className="absolute inset-y-0 left-0 flex w-[76%] max-w-[380px] items-center px-4 py-6 sm:w-[58%] sm:px-5 md:w-[46%] md:max-w-none md:px-10 md:py-8">
          <div className="w-full space-y-4 md:space-y-7">
            <h1 className="text-[22px] font-semibold leading-[1.05] md:text-[42px] md:leading-[1.16] lead-text">
              Ekologiczne zestawy dentystyczne z logo Twojego hotelu
            </h1>
            <p className="max-w-[24ch] text-[13px] leading-tight text-[#2a1b0f] md:max-w-[38ch] md:text-[16px] md:leading-relaxed">
              Bambusowe szczoteczki i pasta do zębów
              <span className="hidden md:inline">
                <br />
              </span>{" "}
              dla hoteli, które dbają o gości i środowisko.
            </p>
            <div className="flex w-full max-w-[220px] flex-col gap-2 sm:max-w-[240px] md:max-w-[360px] md:flex-row md:gap-3">
              <Button
                withArrow
                className="h-9 justify-between px-3 text-[10px] md:h-11 md:flex-1 md:px-5"
              >
                Poproś o ofertę
              </Button>
              <Button
                variant="outline"
                className="h-9 px-3 text-[10px] md:h-11 md:flex-1 md:px-5"
              >
                Zamów bezpłatne próbki
              </Button>
            </div>

            <div className="hidden md:grid md:grid-cols-3 md:gap-5 md:pt-4">
              {heroFeatures.map((feature) => (
                <article key={feature.title} className="text-left">
                  <div className="flex items-center gap-2">
                    <feature.icon
                      className="h-5 w-5 shrink-0 text-black/50"
                      strokeWidth={1.7}
                    />
                    <h3 className="whitespace-nowrap text-[11px] font-semibold tracking-tight text-[#2a1b0f]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-[11px] leading-tight text-black/75">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
