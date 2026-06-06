import Header from './components/Header.jsx';
import About from './components/About.jsx';
import ArticleList from './components/ArticleList.jsx';
import blogData from './blog.js';

function App() {
  return (
    <div className="app-shell">
      <Header
        title={blogData.siteTitle}
        subtitle={blogData.subtitle}
        author={blogData.author}
      />
      <main>
        <About about={blogData.about} intro={blogData.intro} />
        <ArticleList posts={blogData.posts} />
      </main>
    </div>
  );
}

export default App;
