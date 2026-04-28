import Image from "next/image";

const navLinks = [
  { label: "Produkt", href: "#produkt" },
  { label: "Personalizacja", href: "#personalizacja" },
  { label: "Dlaczego warto", href: "#dlaczego-warto" },
  { label: "Kontakt", href: "#kontakt" },
];

export function TopBar() {
  return (
    <header className="w-full border-b border-black/10 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <div className="flex items-center gap-2.5 md:gap-3">
          <Image
            src="/images/logo-mark.svg"
            alt="Hotely mark"
            width={28}
            height={28}
            priority
            className="h-7 w-7 md:h-9 md:w-9"
          />
          <span className="text-lg font-medium tracking-[0.34em] text-[#9C9C9C] md:text-xl">
            HOTELY
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-[#2a1b0f] transition-opacity hover:opacity-65"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center text-neutral-800 md:hidden"
        >
          <span className="sr-only">Open menu</span>
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-6 bg-current" />
            <span className="block h-0.5 w-6 bg-current" />
          </span>
        </button>
        <a
          href="#kontakt"
          className="hidden h-11 items-center justify-center rounded-md border border-[#382612] bg-[#382612] px-5 text-sm font-medium text-white transition-colors hover:border-[#4a3219] hover:bg-[#4a3219] md:inline-flex"
        >
          Poproś o ofertę
        </a>
      </div>
    </header>
  );
}
