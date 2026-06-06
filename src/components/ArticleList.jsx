import Article from './Article.jsx';

function ArticleList({ posts }) {
  return (
    <section className="article-list">
      <h2>Latest articles</h2>
      <div className="articles-grid">
        {posts.map((post) => (
          <Article key={post.id} title={post.title} author={post.author} date={post.date} summary={post.summary} />
        ))}
      </div>
    </section>
  );
}

export default ArticleList;
