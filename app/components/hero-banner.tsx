import { Award, Box, BadgeCheck, Leaf } from "lucide-react";
import Image from "next/image";
import { ContactCtaButtons } from "./contact-cta-buttons";

const heroFeatures = [
  {
    title: "Goście doceniają jakość",
    description: "Komfort każdego dnia",
    icon: Leaf,
  },
  {
    title: "Twoje logo na opakowaniu",
    description: "Personalizacja pod hotel",
    icon: Award,
  },
  {
    title: "Gotowe w 14 dni",
    description: "Realizacja do 14 dni",
    icon: Box,
  },
  {
    title: "Zgodne z normami hotelowymi",
    description: "Odpowiednie standardy dla hoteli",
    icon: BadgeCheck,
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
              Podnieś standard swojego hotelu dzięki ekologicznym zestawom
              dla gości
            </h1>
            <p className="max-w-[24ch] text-[13px] leading-tight text-[#2a1b0f] md:max-w-[38ch] md:text-[16px] md:leading-relaxed">
              Estetyczne, ekologiczne zestawy, które poprawiają
              doświadczenie gościa i wizerunek hotelu.
            </p>
            <div className="flex w-full max-w-[220px] flex-col gap-2 sm:max-w-[240px] md:max-w-[360px] md:flex-row md:gap-3">
              <ContactCtaButtons />
            </div>

            <div className="hidden md:grid md:grid-cols-4 md:gap-8 md:pt-4">
              {heroFeatures.map((feature) => (
                <article key={feature.title} className="text-center">
                  <div className="flex flex-col items-center gap-2">
                    <feature.icon
                      className="h-5 w-5 shrink-0 text-black/50"
                      strokeWidth={1.7}
                    />
                    <h3 className="text-[11px] font-semibold leading-tight tracking-tight text-[#2a1b0f]">
                      {feature.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
