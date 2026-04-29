"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

type ContactFormValues = {
  fullName: string;
  hotelName: string;
  email: string;
  phone: string;
  message: string;
  topic: "Oferta" | "Próbki";
  consent: boolean;
};

export function ContactSection() {
  const searchParams = useSearchParams();
  const topicFromQuery = useMemo(() => {
    const raw = searchParams.get("temat");
    if (!raw) return null;

    const normalized = raw.toLowerCase();
    if (normalized === "oferta" || normalized === "offer") return "Oferta";
    if (normalized === "probki" || normalized === "samples") return "Próbki";

    return null;
  }, [searchParams]);

  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ContactFormValues>({
    defaultValues: {
      fullName: "",
      hotelName: "",
      email: "",
      phone: "",
      message: "",
      topic: "Oferta",
      consent: false,
    },
  });

  const topic = watch("topic");

  useEffect(() => {
    if (topicFromQuery) setValue("topic", topicFromQuery);
  }, [setValue, topicFromQuery]);

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitStatus("idle");
    setSubmitError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        setSubmitStatus("error");
        setSubmitError("Nie udało się wysłać formularza. Spróbuj ponownie.");
        return;
      }

      setSubmitStatus("success");
      reset();
    } catch {
      setSubmitStatus("error");
      setSubmitError(
        "Nie udało się wysłać formularza. Sprawdź połączenie i spróbuj ponownie."
      );
    }
  };

  return (
    <section id="kontakt" className="mx-auto mt-0 w-full max-w-6xl bg-[#f6f3ee] p-5 md:mt-0 md:p-0">
      <div className="grid gap-6 md:grid-cols-[0.95fr_1.05fr] md:gap-0">
        <aside className="relative overflow-hidden bg-[#2a1d13] px-5 py-7 text-white md:min-h-[360px] md:px-8 md:py-9">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80)",
            }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[#2a1d13]/65" aria-hidden="true" />
          <div className="relative">
            <p className="text-[11px] font-medium tracking-[0.16em] text-white/85 md:text-xs">
              SKONTAKTUJ SIĘ Z NAMI
            </p>
            <h2 className="mt-3 text-[34px] font-semibold leading-[1.03] !text-white lead-text md:text-[44px]">
              {topic === "Próbki"
                ? "Otrzymaj wycenę w 24h"
                : "Sprawdź ofertę dla swojego hotelu"}
            </h2>

            <div className="mt-4 space-y-1 text-[11px] font-semibold leading-tight text-white/90 md:text-[15px]">
              <p>Produkcja od 500 szt.</p>
              <p>Realizacja do 14 dni</p>
              <p>Odpowiedź w 24h</p>
            </div>
            <div className="mt-6 space-y-2.5 text-sm text-white/95 md:text-[17px]">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4" strokeWidth={2} />
                <span>+48 519 603 167</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4" strokeWidth={2} />
                <span className="break-all">tomasz@hotely.pl</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4" strokeWidth={2} />
                <span>Polska</span>
              </p>
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2.5 md:bg-white md:p-8 md:pt-9">
          <div>
            <label className="mb-2 block text-[13px] font-medium text-black/70">
              Temat*
            </label>
            <select
              {...register("topic", { required: "Wybierz temat" })}
              className="h-11 w-full border border-black/15 bg-white px-3 text-[15px] text-[#1f1f1f] outline-none focus:border-black/40"
            >
              <option value="Oferta">Oferta</option>
              <option value="Próbki">Próbki</option>
            </select>
          </div>

          <div className="grid gap-2.5 md:grid-cols-2">
            <input
              {...register("fullName", { required: "Wpisz imię i nazwisko" })}
              placeholder="Imię i nazwisko*"
              className="h-11 w-full border border-black/15 bg-white px-3 text-[15px] text-[#1f1f1f] outline-none placeholder:text-[#b6b6b6] focus:border-black/40"
            />
            <input
              {...register("hotelName", { required: "Wpisz nazwę hotelu" })}
              placeholder="Nazwa hotelu*"
              className="h-11 w-full border border-black/15 bg-white px-3 text-[15px] text-[#1f1f1f] outline-none placeholder:text-[#b6b6b6] focus:border-black/40"
            />
            <input
              {...register("email", {
                required: "Wpisz adres e-mail",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Wpisz poprawny e-mail",
                },
              })}
              placeholder="E-mail*"
              className="h-11 w-full border border-black/15 bg-white px-3 text-[15px] text-[#1f1f1f] outline-none placeholder:text-[#b6b6b6] focus:border-black/40"
            />
            <input
              {...register("phone", {
                validate: (value) => {
                  if (topic === "Próbki" && !value) return "Telefon*";
                  return true;
                },
              })}
              placeholder={topic === "Próbki" ? "Telefon*" : "Telefon (opcjonalnie)"}
              className="h-11 w-full border border-black/15 bg-white px-3 text-[15px] text-[#1f1f1f] outline-none placeholder:text-[#b6b6b6] focus:border-black/40"
            />
          </div>

          <textarea
            {...register("message")}
            placeholder="Wiadomość (opcjonalnie)"
            rows={3}
            className="w-full resize-y border border-black/15 bg-white px-3 py-2.5 text-[15px] text-[#1f1f1f] outline-none placeholder:text-[#b6b6b6] focus:border-black/40"
          />

          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center border border-[#382612] bg-[#382612] px-5 text-base font-medium text-white transition-colors hover:border-[#4a3219] hover:bg-[#4a3219]"
          >
            {topic === "Próbki"
              ? "Zamów próbki i sprawdź jakość"
              : "Otrzymaj wycenę"}
          </button>

          <label className="flex items-start gap-2.5 text-[13px] leading-tight text-black/70">
            <input
              type="checkbox"
              {...register("consent", { required: "Potwierdź zgodę na przetwarzanie danych" })}
              className="mt-0.5 h-4 w-4 border-black/30"
            />
            <span>
              Wyrażam zgodę na przetwarzanie moich danych w celu odpowiedzi na
              zapytanie.
            </span>
          </label>

          {(errors.topic ?? errors.fullName ?? errors.hotelName ?? errors.email ?? errors.phone ?? errors.consent) ? (
            <p className="text-sm text-red-700">
              {errors.fullName?.message ??
                errors.hotelName?.message ??
                errors.email?.message ??
                errors.topic?.message ??
                errors.phone?.message ??
                errors.consent?.message}
            </p>
          ) : null}

          {submitStatus === "success" ? (
            <p className="text-sm text-green-700">Dziękujemy. Odpowiemy w ciągu 24h.</p>
          ) : null}

          {submitStatus === "error" && submitError ? (
            <p className="text-sm text-red-700">{submitError}</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
