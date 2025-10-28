import React from 'react';
import LoginForm from '../components/LoginForm';
import './AuthPage.css'; // 共用样式


function LoginPage({ onLogin }) {
  return (
    <div className="auth-page">
      <LoginForm onLogin={onLogin} />
    </div>
  );
}

export default LoginPage;

