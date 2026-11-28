import { Link } from "react-router-dom";
import logoFondo from "../assets/logo.jpeg";

function Home() {
  return (
    <section
      className="hero-banner"
      style={{ backgroundImage: `url(${logoFondo})` }}
    >
      <div className="hero-overlay">
        <div className="hero-content">
          <span className="badge">Lito Store</span>
          <h2>Celulares, audio y perfumes importados</h2>
          <p>
            Explora nuestro catálogo y arma tu pedido de forma simple y rápida.
          </p>
          <Link to="/productos" className="btn-primary">
            Ver productos
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;