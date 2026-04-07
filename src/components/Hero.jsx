function Hero({ onPrimaryClick, onSecondaryClick }) {
  return (
    <section id="hero" className="bg-[#0f172a] px-4 py-20 text-center">
      <div className="mx-auto w-full max-w-3xl">
        <span className="inline-flex rounded-full border border-[#0891b2]/20 bg-[#0891b2]/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[#67e8f9]">
          OCEAN CONVERSATION BLOG
        </span>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-white md:text-7xl">
          Discover the Secrets of the Deep
        </h1>
        <p className="mx-auto mt-4 max-w-[40rem] text-base leading-8 text-slate-300">
          Exploring the mysteries of marine life, from the coral reefs to the
          abyssal plains.
          <br />
          Join us in protecting our blue planet.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            className="rounded-full bg-[#0891b2] px-7 py-4 text-base font-semibold text-white transition hover:bg-[#0e7490]"
            onClick={onPrimaryClick}
          >
            Start Reading
          </button>
          <button
            className="rounded-full border border-white/12 bg-white/10 px-7 py-4 text-base font-semibold text-white transition hover:bg-white/15"
            onClick={onSecondaryClick}
          >
            Latest Issue
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
