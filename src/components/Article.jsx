function Article({ title, author, date, summary }) {
  return (
    <article className="article-card">
      <h3>{title}</h3>
      <p className="meta">
        <span>{author}</span> · <span>{date}</span>
      </p>
      <p>{summary}</p>
    </article>
  );
}

export default Article;
