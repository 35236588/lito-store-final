import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { cart, totalItems } = useCart();
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const cantidadCarrito =
    typeof totalItems === "number"
      ? totalItems
      : cart.reduce((acc, item) => acc + (item.cantidad || 1), 0);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="main-nav" aria-label="Navegación principal">
      <div className="nav-links">
        <Link to="/">Inicio</Link>
        <Link to="/productos">Productos</Link>
        {isAdmin && <Link to="/admin">Admin</Link>}
      </div>

      <div className="nav-actions">
        <Link to="/carrito" className="cart-link" aria-label="Carrito de compras">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span>Carrito ({cantidadCarrito})</span>
        </Link>
        {user ? (
          <button
            type="button"
            className="btn-nav-outline"
            onClick={handleLogout}
          >
            Cerrar sesión
          </button>
        ) : (
          <Link to="/login" className="btn-nav-primary">
            Ingresar
          </Link>
        )}
      </div>
    </nav>
  );
}

export default NavBar;