import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const WHATSAPP_NUMERO = "5491156921592";

function Carrito() {
  const {
    cart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
    totalPrice,
  } = useContext(CartContext);
  const [finalizado, setFinalizado] = useState(false);

  const handleFinalizar = () => {
    if (!cart.length) return;

    const detalleProductos = cart
      .map(
        (item) =>
          `• ${item.nombre} x${item.cantidad} ($${(
            Number(item.precio) * Number(item.cantidad)
          ).toLocaleString("es-AR")})`
      )
      .join("\n");

    const mensaje = `¡Hola Lito Store! Quiero finalizar esta compra:\n\n${detalleProductos}\n\nTotal: $${Number(
      totalPrice
    ).toLocaleString("es-AR")}`;

    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(
      mensaje
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
    clearCart();
    setFinalizado(true);
  };

  if (finalizado) {
    return (
      <section className="page-container cart-box">
        <h2>¡Compra realizada con éxito!</h2>
        <p>Se abrió WhatsApp con el detalle de tu pedido para Lito Store.</p>
        <Link to="/productos" className="btn-primary">
          Volver a productos
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="page-container cart-box">
        <h2>El carrito está vacío</h2>
        <p>Agrega productos para continuar la compra.</p>
        <Link to="/productos" className="btn-primary">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="page-container">
      <h2>Carrito de compras</h2>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <div>
              <h3>{item.nombre}</h3>
              <p>
                Precio unitario: ${Number(item.precio).toLocaleString("es-AR")}{" "}
                | Subtotal: $
                {(Number(item.precio) * Number(item.cantidad)).toLocaleString("es-AR")}
              </p>
            </div>

            <div className="cart-controls">
              <button
                type="button"
                className="btn-qty"
                onClick={() => decrementQuantity(item.id)}
                aria-label="Disminuir cantidad"
              >
                -
              </button>
              <span className="qty-count">{item.cantidad}</span>
              <button
                type="button"
                className="btn-qty"
                onClick={() => incrementQuantity(item.id)}
                aria-label="Aumentar cantidad"
              >
                +
              </button>
              <button
                type="button"
                className="btn-danger-sm"
                onClick={() => removeFromCart(item.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total a pagar: ${totalPrice.toLocaleString("es-AR")}</h3>
        <div className="cart-summary-actions">
          <button type="button" className="btn-secondary" onClick={clearCart}>
            Vaciar carrito
          </button>
          <button type="button" className="btn-primary" onClick={handleFinalizar}>
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  );
}

export default Carrito;