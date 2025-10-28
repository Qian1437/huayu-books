import React from 'react';
import RegisterForm from '../components/RegisterForm';
import './AuthPage.css';

function RegisterPage({ onRegister }) {
  return (
    <div className="auth-page">
      <RegisterForm onRegister={onRegister} />
    </div>
  );
}

export default RegisterPage;
