import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { CartContext } from "../context/CartContext";

function ProductoDetalle() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [noEncontrado, setNoEncontrado] = useState(false);

  useEffect(() => {
    const buscarProducto = async () => {
      setCargando(true);
      setNoEncontrado(false);
      try {
        const docRef = doc(db, "productos", id);
        const resp = await getDoc(docRef);
        if (resp.exists()) {
          setProducto({ id: resp.id, ...resp.data() });
        } else {
          setNoEncontrado(true);
        }
      } catch (err) {
        console.error(err);
        setNoEncontrado(true);
      } finally {
        setCargando(false);
      }
    };

    if (id) buscarProducto();
  }, [id]);

  if (cargando) {
    return (
      <section className="page-container">
        <p className="status-msg">Cargando producto...</p>
      </section>
    );
  }

  if (noEncontrado || !producto) {
    return (
      <section className="page-container cart-box">
        <h2>Producto no encontrado</h2>
        <Link to="/productos" className="btn-primary">
          Volver a productos
        </Link>
      </section>
    );
  }

  return (
    <section className="page-container">
      <div className="detail-card">
        {producto.imagen && (
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="detail-img"
          />
        )}
        <div className="detail-info">
          {producto.categoria && (
            <span className="card-category">{producto.categoria}</span>
          )}
          <h2>{producto.nombre}</h2>
          <p className="card-price">
            ${Number(producto.precio).toLocaleString("es-AR")}
          </p>
          {typeof producto.stock !== "undefined" && (
            <p className="muted">Stock disponible: {producto.stock}</p>
          )}
          <div className="form-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => addToCart(producto, 1)}
            >
              Agregar al carrito
            </button>
            <Link to="/productos" className="btn-secondary">
              Volver
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductoDetalle;