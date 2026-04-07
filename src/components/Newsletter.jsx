function Newsletter() {
  return (
    <section
      id="newsletter"
      className="bg-gradient-to-r from-[#155e75] to-[#0e7490] px-4 py-16 text-white"
    >
      <div className="mx-auto w-full max-w-4xl text-center">
        <h2 className="font-serif text-4xl text-white md:text-5xl">
          Dive Deeper
        </h2>
        <p className="mx-auto mt-4 w-full max-w-[620px] text-base leading-8 text-white/85">
          Join 15,000+ ocean enthusiasts. Get the latest marine biology
          discoveries and conservation news delivered to your inbox weekly.
        </p>
        <form className="mx-auto mt-8 flex w-full max-w-[540px] flex-col items-center justify-center gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
            className="w-full rounded-full border border-white/15 bg-white/10 px-5 py-4 text-sm text-white outline-none placeholder:text-white/60"
          />
          <button
            type="submit"
            className="rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#0f172a] transition hover:bg-slate-100"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-4 text-xs text-white/45">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}

export default Newsletter;
