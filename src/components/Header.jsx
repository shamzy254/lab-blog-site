function Header({ title, subtitle, author }) {
  return (
    <header className="site-header">
      <div className="header-content">
        <p className="eyebrow">Personal blog</p>
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        <p className="author">By {author}</p>
      </div>
    </header>
  );
}

export default Header;
