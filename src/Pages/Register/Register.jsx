// src/Pages/Register/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    surname: '',
    address: '',
    dateOfBirth: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const apiUrls = [
    'https://68c8141e5d8d9f5147343917.mockapi.io/RegisterUsersInMySite', // Первый MockAPI
    'https://68c8141e5d8d9f5147343917.mockapi.io/Users'     // Второй MockAPI (замени на свой, если другой)
  ];

  const MAX_RECORDS = 50; // Лимит MockAPI на бесплатном аккаунте

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    if (form.password !== form.confirmPassword) {
      setMessage('Пароли не совпадают');
      setIsError(true);
      return;
    }

    if (!form.phone || !form.password || !form.name) {
      setMessage('Заполните имя, телефон и пароль');
      setIsError(true);
      return;
    }

    const bodyData = {
      name: form.name,
      surname: form.surname,
      address: form.address,
      dateOfBirth: form.dateOfBirth,
      phone: form.phone,
      password: form.password
    };

    try {
      // Проверяем первый API: сколько записей?
      const resCheck1 = await fetch(apiUrls[0]);
      const dataCheck1 = await resCheck1.json();
      let selectedUrl = apiUrls[0];

      if (dataCheck1.length >= MAX_RECORDS) {
        // Если первый заполнен, проверяем второй
        const resCheck2 = await fetch(apiUrls[1]);
        const dataCheck2 = await resCheck2.json();
        if (dataCheck2.length >= MAX_RECORDS) {
          setMessage('Все API заполнены. Создайте новый ресурс в MockAPI.');
          setIsError(true);
          return;
        }
        selectedUrl = apiUrls[1];
        setMessage('Первый API заполнен, переключаемся на резервный...');
      }

      // Отправляем POST на выбранный URL
      const res = await fetch(selectedUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });

      if (!res.ok) {
        setMessage('Ошибка при сохранении. Попробуйте позже.');
        setIsError(true);
        return;
      }

      setMessage('Регистрация успешна! Переходим на вход...');
      setIsError(false);

      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setMessage('Ошибка соединения с MockAPI. Проверьте URL.');
      setIsError(true);
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Register</h2>
        <p className="subtitle">Создайте аккаунт</p>

        {message && (
          <p style={{
            color: isError ? '#ff6b6b' : '#51cf66',
            textAlign: 'center',
            fontWeight: 'bold',
            margin: '15px 0'
          }}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Имя" value={form.name} onChange={handleChange} required />  <br />
          <br />
          <input name="surname" placeholder="Фамилия" value={form.surname} onChange={handleChange} /> <br />
          <br />
          <input name="address" placeholder="Адрес" value={form.address} onChange={handleChange} /> <br />
          <br />
          <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange} /> <br />
          <br />
          <input name="phone" placeholder="Телефон (+998...)" value={form.phone} onChange={handleChange} required /> <br />
          <br />
          <input type="password" name="password" placeholder="Пароль" value={form.password} onChange={handleChange} required /> <br />
          <br />
          <input type="password" name="confirmPassword" placeholder="Подтвердите пароль" value={form.confirmPassword} onChange={handleChange} required /> <br />
          <br />

          <button type="submit">Создать аккаунт</button>
        </form>

        <p className="footer-text">
          Уже есть аккаунт? <a href="/login">Войти</a>
        </p>
      </div>
    </div>
  );
}

export default Register;