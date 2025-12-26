// src/Pages/Login/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ phone: '', password: '' });
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const apiUrls = [
    'https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite', // Первый
    'https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersBackup'     // Второй
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    try {
      let userFound = false;

      // Проверяем все API по очереди
      for (const url of apiUrls) {
        const res = await fetch(url);
        const users = await res.json();

        const user = users.find(u => u.phone === form.phone && u.password === form.password);
        if (user) {
          userFound = true;
          localStorage.setItem('token', 'fake-token-from-mockapi'); // Фейковый токен для ProtectedRoute

          setMessage('Успешный вход! Перенаправляем...');
          setIsError(false);

          setTimeout(() => {
            navigate(from, { replace: true });
          }, 1500);
          return;
        }
      }

      if (!userFound) {
        setMessage('Неверный телефон или пароль');
        setIsError(true);
      }
    } catch (err) {
      setMessage('Ошибка соединения с MockAPI');
      setIsError(true);
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Login</h2>
        <p className="subtitle">Добро пожаловать!</p>

        {message && (
          <p style={{
            color: isError ? '#ff6b6b' : '#51cf66',
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="phone"
            placeholder="Телефон (+998...)"
            value={form.phone}
            onChange={handleChange}
            required
          /> <br />
          <br />
          <input
            type="password"
            name="password"
            placeholder="Пароль"
            value={form.password}
            onChange={handleChange}
            required
          /> <br />
          <br />
          <button type="submit">Войти</button>
        </form>

        <p className="footer-text">
          Нет аккаунта? <a href="/register">Зарегистрироваться</a>
        </p>
      </div>
    </div>
  );
}

export default Login;