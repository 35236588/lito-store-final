import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Item({ producto }) {
  const { addToCart, getCantidadActual } = useCart();
  const productoNormalizado = {
    ...producto,
    id: producto.id ?? producto.nombre,
  };
  const enCarrito = getCantidadActual(productoNormalizado.id);

  return (
    <article className="card">
      {producto.imagen && (
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="card-img"
        />
      )}
      <div className="card-body">
        {producto.categoria && (
          <span className="card-category">{producto.categoria}</span>
        )}
        <h3>
          <Link to={`/producto/${productoNormalizado.id}`}>
            {producto.nombre}
          </Link>
        </h3>
        <p className="card-price">
          ${Number(producto.precio).toLocaleString("es-AR")}
        </p>
        <div className="card-actions">
          <Link
            to={`/producto/${productoNormalizado.id}`}
            className="btn-secondary"
          >
            Ver detalle
          </Link>
          <button
            type="button"
            className="btn-primary"
            onClick={() => addToCart(productoNormalizado, 1)}
          >
            {enCarrito > 0 ? `Agregar (${enCarrito})` : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default Item;