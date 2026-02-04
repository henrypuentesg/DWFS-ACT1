import { useCart } from "../../hooks/useCart";
import { useNavigate, Link } from "react-router-dom";
import './Checkout.css';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const handlePay = () => {
    alert("¡Pago realizado exitosamente!");
    clearCart();
    navigate("/home");
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <header className="checkout-header">
          <Link to="/home" className="back-to-home">← Volver al Home</Link>
        </header>
        <div className="checkout-empty">
          <h2>Tu carrito está vacío</h2>
          <p>No hay libros para comprar</p>
          <Link to="/home" className="btn btn-primary">
            Continuar comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <header className="checkout-header">
        <Link to="/home" className="back-to-home">← Volver al Home</Link>
      </header>

      <div className="checkout-container">
        <div className="checkout-items">
          <h2>Resumen de la Compra</h2>
          <div className="items-list">
            {cartItems.map(item => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.title} className="checkout-item-image" />
                <div className="checkout-item-info">
                  <h3>{item.title}</h3>
                  <p className="author">{item.author}</p>
                  <p className="quantity">Cantidad: {item.quantity}</p>
                </div>
                <div className="checkout-item-price">
                  <p className="unit-price">${item.price.toFixed(2)}</p>
                  <p className="total-price">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="checkout-summary">
          <h3>Resumen del Pedido</h3>

          <div className="summary-details">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Envío:</span>
              <span className="free">Gratis</span>
            </div>
            <div className="summary-row">
              <span>Impuestos:</span>
              <span>${(totalPrice * 0.1).toFixed(2)}</span>
            </div>
          </div>

          <div className="summary-total">
            <strong>Total a pagar:</strong>
            <strong className="final-price">${(totalPrice * 1.1).toFixed(2)}</strong>
          </div>

          <div className="checkout-form">
            <h4>Información de Pago</h4>
            <input type="text" placeholder="Nombre completo" required />
            <input type="email" placeholder="Correo electrónico" required />
            <input type="text" placeholder="Número de tarjeta" maxLength="19" required />
            <div className="form-row">
              <input type="text" placeholder="MM/AA" maxLength="5" required />
              <input type="text" placeholder="CVV" maxLength="3" required />
            </div>
          </div>

          <button className="btn-pay" onClick={handlePay}>
            💳 Pagar ${(totalPrice * 1.1).toFixed(2)}
          </button>
          <Link to="/home" className="btn-continue">
            Continuar comprando
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Checkout;