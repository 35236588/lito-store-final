import logo from "../assets/logo.jpeg";
import NavBar from "./NavBar";

function Header() {
  return (
    <header className="site-header">
      <div className="header-top">
        <img src={logo} alt="Lito Store" className="brand-logo" />
        <div className="brand-info">
          <h1>Lito Store</h1>
          <p>Celulares • Audio • Perfumes Importados</p>
        </div>
      </div>
      <NavBar />
    </header>
  );
}

export default Header;