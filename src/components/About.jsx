function About({ about, intro }) {
  return (
    <section className="about-section">
      <h2>About this blog</h2>
      <p>{about}</p>
      <p>{intro}</p>
    </section>
  );
}

export default About;
