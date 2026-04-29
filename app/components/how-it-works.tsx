import { FileText, Mail, Package, Truck } from "lucide-react";

const steps = [
  {
    title: "1. Wyślij zapytanie (30 sekund)",
    description: "Wypełnij formularz — bez długich rozmów.",
    icon: Mail,
  },
  {
    title: "2. Otrzymaj wycenę w 24h",
    description: "Szybko odpowiemy i przygotujemy ofertę.",
    icon: FileText,
  },
  {
    title: "3. Zamów próbki",
    description: "Sprawdź jakość przed decyzją.",
    icon: Package,
  },
  {
    title: "4. Wdrażasz u siebie",
    description: "Gotowe do wdrożenia w Twoim hotelu.",
    icon: Truck,
  },
];

export function HowItWorks() {
  return (
    <section
      id="dlaczego-warto"
      className="mx-auto mt-0 w-full max-w-6xl bg-[#f9f8f6] px-5 py-8 md:mt-0 md:px-8 md:py-10"
    >
      <h2 className="text-center text-[24px] font-semibold leading-[1.05] md:text-[30px] lead-text">
        Jak szybko możesz wdrożyć to w hotelu
      </h2>

      <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-4 md:gap-x-5 md:gap-y-0">
        {steps.map((step, index) => (
          <article key={step.title} className="relative px-2 text-center md:px-3">
            {index < steps.length - 1 ? (
              <div
                aria-hidden="true"
                className="absolute left-full top-7 hidden w-12 -translate-x-1/2 justify-center md:flex"
              >
                <span className="h-px w-full bg-black/20" />
              </div>
            ) : null}

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <step.icon className="h-6 w-6 text-black/45" strokeWidth={1.7} />
            </div>
            <h3 className="mt-3 text-[14px] font-semibold text-[#2a1b0f] md:text-[19px]">
              {step.title}
            </h3>
            <p className="mt-1 text-[12px] leading-tight text-black/75 md:text-base">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
