function SectionWaveIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
      <path d="M4 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
      <path d="M4 16c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" />
    </svg>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="grid gap-1">
      <div className="inline-flex items-center gap-3 font-serif text-3xl text-[#0f172a] md:text-4xl">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#67e8f9] bg-[#ecfeff] text-[#0891b2]">
          <SectionWaveIcon className="h-3.5 w-3.5" />
        </span>
        <span>{title}</span>
      </div>
      <p className="text-sm text-[#64748b]">{subtitle}</p>
    </div>
  );
}

export default SectionHeader;
