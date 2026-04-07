import { useEffect, useState } from "react";
import "./App.css";
import articles from "../data/article.json";
import metrics from "../data/metrics.json";
import ArticleGrid from "./components/ArticleGrid";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Newsletter from "./components/Newsletter";
import SearchBar from "./components/SearchBar";
import SectionHeader from "./components/SectionHeader";

const navItems = [
  { id: "stories", label: "Stories" },
  { id: "conservation", label: "Conservation" },
  { id: "expeditions", label: "Expeditions" },
  { id: "about", label: "About Us" },
];

function IconLeaf(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      {...props}
    >
      <path d="M5 15c6 0 10-4 14-10 0 10-4 14-10 14-2.5 0-4-1-4-4Z" />
      <path d="M7 17c1-3 4-6 8-8" />
    </svg>
  );
}

function IconCompass(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      {...props}
    >
      <path d="M5 12h12" />
      <path d="m13 8 4 4-4 4" />
    </svg>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const closeMenuOnResize = () => {
      if (window.innerWidth > 820) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", closeMenuOnResize);
    return () => window.removeEventListener("resize", closeMenuOnResize);
  }, []);

  const scrollToSection = (id) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsOpen(false);
  };

  const filteredArticles = articles.filter((article) => {
    const query = searchQuery.toLowerCase();
    return (
      article.title.toLowerCase().includes(query) ||
      article.author.toLowerCase().includes(query)
    );
  });

  const marineLifeArticles = articles.slice(0, 4);
  const conservationCard = articles.find(
    (article) => article.title === "Coral Bleaching: A Silent Emergency",
  );
  const expeditionCard = articles.find(
    (article) => article.title === "The Great Barrier Reef: A World Wonder",
  );

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#0f172a]">
      <Navbar
        isOpen={isOpen}
        navItems={navItems}
        onToggle={() => setIsOpen((value) => !value)}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero
          onPrimaryClick={() => scrollToSection("marine-life")}
          onSecondaryClick={() => scrollToSection("about")}
        />

        <section
          id="stories"
          className="mx-auto w-[min(1120px,calc(100%-2.5rem))] py-16"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
            <div>
              <h2 className="font-serif text-3xl leading-none text-[#0f172a] md:text-4xl">
                Latest Stories
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Curated insights from the frontlines of oceanography.
              </p>
            </div>

            <SearchBar
              value={searchQuery}
              placeholder="Search by title or author..."
              ariaLabel="Search stories"
              onChange={setSearchQuery}
            />
          </div>

          <p className="mt-4 text-sm text-[#64748b]">
            {filteredArticles.length} stories found
          </p>

          {filteredArticles.length > 0 ? (
            <ArticleGrid articles={filteredArticles} variant="latest" />
          ) : (
            <div className="grid justify-items-center gap-3 pt-10 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#ecfeff] text-[#0891b2]">
                <SearchBar.FishIcon className="h-6 w-6" />
              </span>
              <h3 className="font-serif text-xl text-[#0f172a]">
                No stories found
              </h3>
              <p className="max-w-md text-base text-[#475569]">
                No articles match your search. Try a different keyword or clear
                the filter.
              </p>
              <button
                className="rounded-full bg-[#0891b2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0e7490]"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </button>
            </div>
          )}
        </section>

        <section id="marine-life" className="bg-[#f8fafc] py-14">
          <div className="mx-auto w-[min(1120px,calc(100%-2.5rem))]">
            <SectionHeader
              title="Marine Life"
              subtitle="Discover the incredible creatures of our oceans."
            />
            <ArticleGrid articles={marineLifeArticles} variant="marine" />
          </div>
        </section>

        <section
          id="conservation"
          className="mx-auto w-[min(1120px,calc(100%-2.5rem))] py-16"
        >
          <div className="grid gap-1">
            <div className="inline-flex items-center gap-4 font-serif text-3xl text-[#0f172a] md:text-4xl">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ecfeff] text-[#0891b2]">
                <IconLeaf className="h-4 w-4" />
              </span>
              <span>Conservation</span>
            </div>
            <p className="text-sm text-[#64748b]">
              Protecting our oceans for future generations
            </p>
          </div>

          <article className="mt-8 grid w-full max-w-[760px] gap-0 overflow-hidden rounded-[1.35rem] bg-[#f8fafc] md:grid-cols-[225px_minmax(0,1fr)]">
            <img
              src={conservationCard?.image}
              alt={conservationCard?.title}
              className="h-full min-h-[210px] w-full object-cover"
            />
            <div className="px-10 py-8">
              <p className="text-xs text-[#64748b]">
                {conservationCard?.date}
                <span className="px-2">&bull;</span>
                {conservationCard?.author}
              </p>
              <h3 className="mt-3 max-w-md font-serif text-xl leading-tight text-[#0f172a]">
                {conservationCard?.title}
              </h3>
              <p className="mt-4 max-w-md text-base leading-8 text-[#475569]">
                {conservationCard?.excerpt}
              </p>
              <a
                className="mt-5 inline-block text-sm font-semibold text-[#0891b2] hover:text-[#0e7490]"
                href="#newsletter"
              >
                Read Story
              </a>
            </div>
          </article>
        </section>

        <section
          id="expeditions"
          className="w-full bg-[#0f172a] py-16 text-white"
        >
          <div className="mx-auto w-[min(1120px,calc(100%-2.5rem))]">
            <div className="grid gap-1">
              <div className="inline-flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0891b2]/20 text-[#67e8f9]">
                  <IconCompass className="h-4 w-4" />
                </span>
                <h2 className="font-serif text-3xl text-white md:text-4xl">
                  Expeditions
                </h2>
              </div>
              <p className="text-sm text-slate-300">
                Journeys to the most remote corners of the ocean
              </p>
            </div>

            <article className="relative mt-6 w-full max-w-[660px] overflow-hidden rounded-2xl">
              <img
                src={expeditionCard?.image}
                alt={expeditionCard?.title}
                className="h-[330px] w-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-b from-transparent via-transparent to-slate-950/90 px-5 py-5">
                <p className="text-xs text-slate-200">
                  {expeditionCard?.date}
                  <span className="px-2">&bull;</span>
                  {expeditionCard?.author}
                </p>
                <h3 className="mt-1 font-serif text-xl leading-tight text-white">
                  {expeditionCard?.title}
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-7 text-slate-200">
                  {expeditionCard?.excerpt}
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="about" className="bg-[#ecfeff] py-20 text-center">
          <div className="mx-auto w-[min(980px,calc(100%-2.5rem))]">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#0891b2] text-white">
              <Navbar.WaveIcon className="h-7 w-7" />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-[#0f172a] md:text-5xl">
              About DeepBlue
            </h2>
            <p className="mx-auto mt-5 w-full max-w-[660px] text-base leading-8 text-[#475569]">
              DeepBlue is a community of ocean enthusiasts, marine biologists,
              and conservationists dedicated to sharing the wonders of our blue
              planet. Founded in 2020, we've grown to a community of over 15,000
              readers who care deeply about marine life and ocean conservation.
            </p>

            <div className="mx-auto mt-10 grid w-full max-w-[720px] grid-cols-1 gap-8 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label}>
                  <strong className="block text-[2.2rem] font-bold leading-none text-[#0891b2]">
                    {item.value}
                  </strong>
                  <span className="mt-2 block text-sm text-[#64748b]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Newsletter />
      </main>

      <Footer navItems={navItems} onNavigate={scrollToSection} />
    </div>
  );
}

export default App;
