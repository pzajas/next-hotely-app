"use client";

import { Check, Leaf, PencilLine, ShieldCheck, Tag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const productPoints = [
  {
    title: "Szczoteczka do zębów z bambusa",
    description: "miękkie włosie, biodegradowalny uchwyt",
  },
  {
    title: "Pasta do zębów 5 g",
    description: "w tubce, naturalna formuła",
  },
  {
    title: "Opakowanie papierowe",
    description: "możliwość personalizacji logo Twojego hotelu",
  },
];

const productImages = [
  "/images/PHOTO_1.png",
  "/images/PHOTO_2.png",
  "/images/PHOTO_3.png",
  "/images/PHOTO_4.png",
];

const productHighlights = [
  { id: "materials", label: "Biodegradowalne materiały", icon: Leaf },
  { id: "design", label: "Minimalistyczny design", icon: PencilLine },
  {
    id: "hotels",
    label: (
      <>
        Idealne do hoteli <span className="hidden md:inline"><br /></span>3* - 5*
      </>
    ),
    icon: Tag,
  },
  { id: "ce", label: "Zgodne z normami CE", icon: ShieldCheck },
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
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${productImages[activeImageIndex]})`,
            }}
          />
          {previousImageIndex !== null ? (
            <div
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
                isFading ? "opacity-0" : "opacity-100"
              }`}
              style={{
                backgroundImage: `url(${productImages[previousImageIndex]})`,
              }}
            />
          ) : null}
        </div>

        <div className="grid grid-cols-3 gap-3 md:col-start-1 md:row-start-2 md:gap-2.5">
          {sideThumbnails.map((imageSrc, index) => (
            <button
              key={imageSrc}
              type="button"
              className="aspect-square w-full rounded-md bg-cover bg-center"
              style={{ backgroundImage: `url(${imageSrc})` }}
              aria-label={`Miniatura zestawu dentystycznego ${index + 1}`}
              onClick={() => goToImage(productImages.indexOf(imageSrc))}
            />
          ))}
        </div>

        <div className="md:col-start-2 md:row-start-1 md:self-start">
          <h2 className="text-[24px] font-semibold leading-[1.05] md:text-[40px] lead-text">
            Zestaw dentystyczny
          </h2>

          <p className="mt-4 text-base font-semibold text-[#2a1b0f] md:text-[20px]">
            1 zestaw zawiera:
          </p>
          <ul className="mt-5 space-y-4 md:space-y-5">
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
                  <span className="mt-0.5 block text-[15px] leading-tight text-black/80 md:text-[14px]">
                    {point.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 border-black/10 md:col-start-2 md:row-start-2 md:self-center md:grid-cols-4 md:items-stretch md:divide-x md:divide-black/10 md:gap-0">
          {productHighlights.map((highlight) => (
            <article
              key={highlight.id}
              className="px-2 text-center md:flex md:h-full md:flex-col md:items-center md:justify-center md:px-3"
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
