"use client";

import { Award, BadgeCheck, Check, ShieldCheck, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

const productPoints = [
  {
    title: "Lepsze doświadczenie gościa w pokoju",
    description: "",
  },
  {
    title: "Spójny, premium wizerunek hotelu",
    description: "",
  },
  {
    title: "Personalizacja – Twoje logo na opakowaniu",
    description: "",
  },
  {
    title: "Gotowy zestaw (szczoteczka + pasta)",
    description: "",
  },
];

const productImages = [
  "/images/PHOTO_1.webp",
  "/images/PHOTO_2.webp",
  "/images/PHOTO_3.webp",
  "/images/PHOTO_4.webp",
];

const productHighlights = [
  { id: "quality", label: "Goście doceniają jakość", icon: BadgeCheck },
  { id: "logo", label: "Twoje logo na opakowaniu", icon: Award },
  { id: "time", label: "Gotowe w 14 dni", icon: Truck },
  { id: "compliance", label: "Zgodne z normami hotelowymi", icon: ShieldCheck },
];

export function ProductHighlight() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [previousImageIndex, setPreviousImageIndex] = useState<number | null>(
    null,
  );
  const [isFading, setIsFading] = useState(false);

  const goToImage = (nextIndex: number) => {
    if (nextIndex === activeImageIndex) return;

    setPreviousImageIndex(activeImageIndex);
    setActiveImageIndex(nextIndex);
    setIsFading(false);
  };

  useEffect(() => {
    if (previousImageIndex === null) return;

    const frameId = window.requestAnimationFrame(() => {
      setIsFading(true);
    });

    const timeoutId = window.setTimeout(() => {
      setPreviousImageIndex(null);
      setIsFading(false);
    }, 700);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
    };
  }, [previousImageIndex]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const nextIndex = (activeImageIndex + 1) % productImages.length;
      goToImage(nextIndex);
    }, 10000);

    return () => window.clearInterval(intervalId);
  }, [activeImageIndex]);

  const sideThumbnails = useMemo(
    () => productImages.filter((_, index) => index !== activeImageIndex),
    [activeImageIndex],
  );

  return (
    <section
      id="personalizacja"
      className="mx-auto mt-0 w-full max-w-6xl bg-white px-5 py-4 md:mt-0 md:px-7 md:py-4"
    >
      <div className="grid gap-6 md:grid-cols-[360px_minmax(0,1fr)] md:grid-rows-[auto_auto] md:gap-x-12 md:gap-y-2.5">
        <div
          className="relative aspect-square w-full overflow-hidden rounded-md md:col-start-1 md:row-start-1 md:aspect-4/3"
          role="img"
          aria-label="Duże zdjęcie zestawu dentystycznego"
        >
          <Image
            src={productImages[activeImageIndex]}
            alt="Zestaw dentystyczny"
            fill
            sizes="(max-width: 768px) 100vw, 360px"
            className="object-cover object-center"
            priority
          />
          {previousImageIndex !== null ? (
            <div
              className={`absolute inset-0 transition-opacity duration-700 ${
                isFading ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image
                src={productImages[previousImageIndex]}
                alt="Zestaw dentystyczny (poprzednia wersja)"
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover object-center"
              />
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-3 gap-3 md:col-start-1 md:row-start-2 md:gap-2.5">
          {sideThumbnails.map((imageSrc, index) => (
            <button
              key={imageSrc}
              type="button"
              className="relative aspect-square w-full overflow-hidden rounded-md"
              aria-label={`Miniatura zestawu dentystycznego ${index + 1}`}
              onClick={() => goToImage(productImages.indexOf(imageSrc))}
              >
                <Image
                  src={imageSrc}
                  alt={`Miniatura zestawu dentystycznego ${index + 1}`}
                  fill
                  sizes="(max-width: 768px) 25vw, 120px"
                  className="object-cover object-center"
                />
              </button>
          ))}
        </div>

        <div className="md:col-start-2 md:row-start-1 md:self-start">
          <h2 className="text-[24px] font-semibold leading-[1.05] md:text-[40px] lead-text">
            Co zyskuje Twój hotel
          </h2>

          <div className="mt-3 rounded-md border border-black/10 bg-[#f9f8f6] px-3 py-2 text-[12px] leading-tight text-black/75 md:mt-4 md:px-4 md:py-3 md:text-[13px]">
            <p className="font-semibold text-black/80">
              Zaufanie budują hotele w całej Polsce
            </p>
            <p className="mt-0.5">Współpracujemy z obiektami 3★–5★</p>
          </div>

          <p className="mt-4 text-[14px] leading-tight text-black/75 md:text-[18px] md:leading-snug">
            Zestawy, które poprawiają doświadczenie gościa
            <span className="hidden md:inline">
              <br />
            </span>{" "}
            i wzmacniają wizerunek hotelu
          </p>

          <ul className="mt-5 space-y-3 md:space-y-3.5">
            {productPoints.map((point) => (
              <li
                key={point.title}
                className="flex items-start gap-3 text-[#2a1b0f]"
              >
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2a1b0f]"
                  strokeWidth={2.5}
                />
                <span>
                  <span className="block text-[16px] font-semibold leading-tight md:text-[16px]">
                    {point.title}
                  </span>
                  {point.description ? (
                    <span className="mt-0.5 block text-[15px] leading-tight text-black/80 md:text-[14px]">
                      {point.description}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[12px] leading-tight text-black/70 md:text-[14px]">
            Produkcja od 500 szt. • Odpowiedź w 24h
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 border-black/10 md:col-start-2 md:row-start-2 md:self-center md:grid-cols-4 md:items-stretch md:divide-x md:divide-black/10 md:gap-0">
          {productHighlights.map((highlight) => (
            <article
              key={highlight.id}
              className="flex flex-col items-center justify-center px-2 text-center md:h-full md:px-3"
            >
              <highlight.icon
                className="mx-auto h-6 w-6 text-black/55"
                strokeWidth={1.7}
              />
              <p className="mt-2 text-[12px] leading-tight text-[#2a1b0f] md:min-h-[2.5rem] md:text-[13px]">
                {highlight.label}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
