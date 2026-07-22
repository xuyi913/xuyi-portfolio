export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 bg-accent" />
          <p className="heading-lg text-xl text-white">Lumi Xu</p>
        </div>
        <p className="text-sm font-normal text-secondary">
          Designed & Built by Lumi Xu. · Next.js · Framer Motion
        </p>
      </div>
      <div className="mx-auto mt-8 h-2 max-w-6xl bg-accent" />
    </footer>
  );
}
