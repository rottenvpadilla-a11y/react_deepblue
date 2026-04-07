import Navbar from "./Navbar";

function Footer({ onNavigate }) {
  return (
    <footer className="bg-[#020617] px-4 pt-10 text-slate-300">
      <div className="mx-auto grid w-full max-w-[760px] gap-10 pb-8 md:grid-cols-[1.9fr_1fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0891b2] text-white shadow-sm">
              <Navbar.WaveIcon className="h-4 w-4" />
            </span>
            <span className="font-serif text-2xl font-bold text-white">
              DeepBlue
            </span>
          </div>
          <p className="mt-4 max-w-[260px] text-sm leading-7 text-[#94a3b8]">
            Dedicated to exploring and preserving the wonders of our oceans.
            Educate, inspire, protect.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">Explore</h3>
          <button
            className="mt-4 block text-sm text-[#94a3b8] transition hover:text-[#67e8f9]"
            onClick={() => onNavigate("marine-life")}
          >
            Marine Life
          </button>
          <button
            className="mt-3 block text-sm text-[#94a3b8] transition hover:text-[#67e8f9]"
            onClick={() => onNavigate("conservation")}
          >
            Conservation
          </button>
          <button
            className="mt-3 block text-sm text-[#94a3b8] transition hover:text-[#67e8f9]"
            onClick={() => onNavigate("expeditions")}
          >
            Expeditions
          </button>
          <button
            className="mt-3 block text-sm text-[#94a3b8] transition hover:text-[#67e8f9]"
            onClick={() => onNavigate("about")}
          >
            About Us
          </button>
        </div>

        <div>
          <h3 className="text-base font-semibold text-white">Connect</h3>
          <p className="mt-4 text-sm text-[#94a3b8]">Contact</p>
          <p className="mt-3 text-sm text-[#94a3b8]">Write for Us</p>
          <p className="mt-3 text-sm text-[#94a3b8]">Privacy Policy</p>
          <p className="mt-3 text-sm text-[#94a3b8]">Terms of Service</p>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-[760px] flex-col justify-between gap-3 border-t border-white/10 py-5 text-xs text-[#64748b] sm:flex-row">
        <span>&copy; 2026 DeepBlue Blog. All rights reserved.</span>
        <span>Made with heart for the Ocean</span>
      </div>
    </footer>
  );
}

export default Footer;
