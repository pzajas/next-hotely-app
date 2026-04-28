import Image from "next/image";

export function WebFooter() {
  return (
    <footer className="mx-auto hidden w-full max-w-6xl bg-[#1f160f] text-white md:block">
      <div className="flex h-14 items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo-mark.svg"
            alt="Hotely mark"
            width={18}
            height={18}
            className="h-[18px] w-[18px] opacity-90"
          />
          <span className="text-xs tracking-[0.28em] text-white/85">HOTELY</span>
        </div>
        <p className="text-xs text-white/70">© 2024 hotely.pl</p>
        <div className="flex items-center gap-8 text-xs text-white/85">
          <a href="#" className="transition-opacity hover:opacity-70">
            Polityka prywatności
          </a>
          <a href="#" className="transition-opacity hover:opacity-70">
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}
