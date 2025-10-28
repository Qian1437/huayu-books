import React from 'react';
import { Link } from 'react-router-dom';

function CheckoutPage() {
  return (
    <div style={{
      padding: '3rem',
      textAlign: 'center'
    }}>
      <h2>✅ Order Placed Successfully!</h2>
      <p>Thank you for your order. This was a simulated checkout.</p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          marginTop: '2rem',
          padding: '0.75rem 1.5rem',
          backgroundColor: '#007bff',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '6px'
        }}
      >
        Return to Home
      </Link>
    </div>
  );
}

export default CheckoutPage;
