import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, decreaseQuantity, totalPrice, clearCart, totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/checkout");
    setIsOpen(false);
  };

  return (
    <div className="cart-container">
      <button
        className="cart-toggle"
        onClick={() => setIsOpen(!isOpen)}
        title="Abrir carrito"
      >
        🛒
        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
      </button>

      <div className={`cart-panel ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Tu Carrito</h3>
          <button
            className="close-btn"
            onClick={() => setIsOpen(false)}
            title="Cerrar carrito"
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>📚 Tu carrito está vacío</p>
            <p className="cart-hint">Agrega libros para comenzar</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.title} className="cart-item-image" />
                  <div className="cart-item-info">
                    <h4>{item.title}</h4>
                    <p className="cart-item-author">{item.author}</p>
                    <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                      title="Disminuir cantidad"
                    >
                      −
                    </button>
                    <span className="qty">{item.quantity}</span>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Eliminar del carrito"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total">
                <strong>Total: ${totalPrice.toFixed(2)}</strong>
              </div>
              <button
                className="btn-checkout"
                onClick={handleCheckout}
              >
                Proceder al Pago
              </button>
              <button
                className="btn-clear"
                onClick={clearCart}
              >
                Limpiar Carrito
              </button>
            </div>
          </>
        )}
      </div>

      {isOpen && (
        <div
          className="cart-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Cart;
