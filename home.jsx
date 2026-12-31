import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home page">

      <div className="home-content">
        <h3>Hello, I'm</h3>

        <h1>
          Surya <span>Ram</span>
        </h1>

        <h2>
          Java Developer | React Enthusiast
        </h2>

        <p>
          Building modern and responsive web applications
          with passion and purpose.
        </p>

        <Link to="/about" className="btn">
          About Me →
        </Link>
      </div>
      <div className="home-image">
  <img src="surya.png.jpeg" alt="Surya Ram" />
</div>

      <div className="dream-text">
        <h2>Dream Big</h2>
        <h2>Code Bigger</h2>
      </div>

    </section>
  );
}

export default Home;