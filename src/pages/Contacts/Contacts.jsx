import { useState, useRef } from 'react';
import Header from '../../components/Header/Header';
import { contactsData } from './contactsData';

import './Contacts.scss';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: false, // Скрытая ловушка для спам-ботов
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Фиксируем время открытия страницы для защиты от мгновенной отправки скриптами
  const mountTimeRef = useRef(Date.now());

  // Извлекаем контакты из общего файла данных
  const { email, emailText, telegram, github } = contactsData;

  const handleChange =  (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Защита от спама: если бот заполнил скрытый чекбокс
    if (formData.botcheck) {
      return;
    }

    // 2. Защита от спама: если форма отправлена быстрее, чем за 2 секунды
    if (Date.now() - mountTimeRef.current < 2000) {
      setError('Пожалуйста, заполните форму внимательнее и попробуйте снова.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '72082ef2-7056-4609-97bb-b259201c0794',
          subject: 'Новое сообщение со страницы Контакты',
          name: formData.name,
          email: formData.email,
          message: formData.message,
          botcheck: formData.botcheck,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '', botcheck: false });
        mountTimeRef.current = Date.now(); // Обновляем таймер для следующей отправки
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        throw new Error(data.message || 'Ошибка при отправке сообщения');
      }
    } catch (err) {
      setError(err.message || 'Не удалось отправить сообщение. Проверьте интернет и попробуйте позже.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="contacts">
        <section className="contacts__content container">
          <h1 className="contacts__title">Связаться со мной</h1>
          <h2 className="contacts__subtitle">Оставьте сообщение, и я отвечу вам в ближайшее время!</h2>

          <div className="contacts__inner">
            <form onSubmit={handleSubmit} className="contacts__form">
              {/* Скрытое поле-ловушка (Honeypot) для ботов */}
              <input
                type="checkbox"
                name="botcheck"
                checked={formData.botcheck}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <input
                type="text"
                name="name"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={handleChange}
                disabled={isLoading}
                required
                className="contacts__input"
              />
              <input
                type="email"
                name="email"
                placeholder="Ваш Email"
                value={formData.email}
                onChange={handleChange}
                disabled={isLoading}
                required
                className="contacts__input"
              />
              <textarea
                name="message"
                placeholder="Ваше сообщение..."
                value={formData.message}
                onChange={handleChange}
                disabled={isLoading}
                required
                className="contacts__textarea"
              />

              {error && <p className="contacts__error">{error}</p>}

              <button
                type="submit"
                className="contacts__button button"
                disabled={isLoading}
              >
                {isLoading ? 'Отправка...' : 'Отправить'}
              </button>

              {submitted && (
                <p className="contacts__success">
                  ✨ Сообщение успешно отправлено!
                </p>
              )}
            </form>

            <div className="contacts__socials">
              <h3>Или пишите напрямую:</h3>

              <a href={email} className="contacts__link">
                {emailText}
              </a>
              <a href={telegram} className="contacts__link" target="_blank" rel="noreferrer">
                Telegram
              </a>
              <a href={github} className="contacts__link" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
