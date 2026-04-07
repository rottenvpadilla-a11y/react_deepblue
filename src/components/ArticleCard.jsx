function ArticleCard({ article, variant = "marine" }) {
  const isLatest = variant === "latest";

  return (
    <article
      className={`group overflow-hidden bg-white transition-all duration-300 ${
        isLatest
          ? "rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(15,23,42,0.12)]"
          : "rounded-xl border border-slate-200 shadow-sm hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(15,23,42,0.08)]"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={article.image}
          alt={article.title}
          className="block aspect-[1.18/1] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {isLatest ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-[#0891b2] shadow-sm">
            {article.category}
          </span>
        ) : null}
      </div>
      <div
        className={
          isLatest ? "flex min-h-[250px] flex-col px-0 pb-0 pt-3" : "p-4"
        }
      >
        <p className="text-xs text-[#64748b]">
          {article.date} <span className="px-1">&bull;</span> {article.author}
        </p>
        <h3
          className={`mt-2 font-serif text-xl leading-snug transition-colors duration-200 ${
            isLatest
              ? "min-h-[4.75rem] text-[#0f172a] group-hover:text-[#0891b2]"
              : "text-[#0f172a] group-hover:text-[#0891b2]"
          }`}
        >
          {article.title}
        </h3>
        <p
          className={`${
            isLatest
              ? "mt-2 min-h-[6.8rem] text-base leading-8"
              : "mt-2 text-base leading-7"
          } text-[#475569]`}
        >
          {article.excerpt}
        </p>
        {isLatest ? (
          <a
            className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-[#0891b2] transition-colors duration-200 group-hover:text-[#0e7490]"
            href="#newsletter"
          >
            Read Story
            <span className="transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default ArticleCard;
