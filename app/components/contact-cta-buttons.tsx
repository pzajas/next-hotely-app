"use client";

import { useRouter } from "next/navigation";
import { Button } from "./button";

function scrollToKontakt() {
  const el = document.getElementById("kontakt");
  if (!el) return;

  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function ContactCtaButtons() {
  const router = useRouter();

  const go = (topic: "oferta" | "probki") => {
    // Nawet jeśli URL się nie zmienia (ten sam hash/topic), to i tak przewijamy ręcznie.
    router.push(`/?temat=${topic}#kontakt`);
    requestAnimationFrame(scrollToKontakt);
  };

  return (
    <>
      <Button
        withArrow
        className="h-9 justify-between px-3 text-[10px] md:h-11 md:flex-1 md:px-5"
        onClick={() => go("oferta")}
      >
        Otrzymaj wycenę
      </Button>

      <Button
        variant="outline"
        className="h-9 px-3 text-[10px] md:h-11 md:flex-1 md:px-5"
        onClick={() => go("probki")}
      >
        Zamów próbki i sprawdź jakość
      </Button>
    </>
  );
}

