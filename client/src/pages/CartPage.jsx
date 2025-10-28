import React from 'react';
import { useNavigate } from 'react-router-dom';

function CartPage({ cartItems, clearCart, removeFromCart, decreaseQuantity }) {
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    clearCart();
    navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return <p style={{ padding: '2rem' }}>Your cart is empty.</p>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Your Cart</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {cartItems.map((item) => (
          <li
            key={item.id}
            style={{
              marginBottom: '1rem',
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '6px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div>
              <strong>{item.title}</strong> <br />
              Quantity: {item.quantity} <br />
              Subtotal: CHF {(item.price * item.quantity).toFixed(2)}
            </div>
            <div>
              <button
                onClick={() => decreaseQuantity(item.id)}
                style={{
                  marginRight: '0.5rem',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.9rem',
                  backgroundColor: '#ffc107',
                  color: '#000',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                -1
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.9rem',
                  backgroundColor: '#dc3545',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p><strong>Total: CHF {total.toFixed(2)}</strong></p>

      <button
        onClick={handleCheckout}
        style={{
          padding: '0.6rem 1.5rem',
          fontSize: '1rem',
          backgroundColor: '#28a745',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginTop: '1rem'
        }}
      >
        Checkout
      </button>
    </div>
  );
}

export default CartPage;
