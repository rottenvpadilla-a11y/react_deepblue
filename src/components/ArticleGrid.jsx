import ArticleCard from "./ArticleCard";

function ArticleGrid({ articles, variant = "marine" }) {
  const isLatest = variant === "latest";

  return (
    <div
      className={
        isLatest
          ? "mt-7 grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-3"
          : "mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3"
      }
    >
      {articles.map((article, index) => (
        <div
          key={article.title}
          className={!isLatest && index === 3 ? "xl:col-start-1" : ""}
        >
          <ArticleCard article={article} variant={variant} />
        </div>
      ))}
    </div>
  );
}

export default ArticleGrid;
