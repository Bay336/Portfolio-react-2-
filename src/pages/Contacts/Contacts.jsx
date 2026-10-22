import { useState } from 'react';
import './Contacts.scss'; // Все стили переносим сюда
import Header from '../../components/Header/Header'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Отправленные данные:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000); 
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
  <>
  <Header />
    <div className="contacts">
      
      {/* Исправили id на className и разделили классы */}
      <section className="contacts__content container"> 
        <h1 className="contacts__title">Связаться со мной</h1>
        <h2 className="contacts__subtitle">Оставьте сообщение, и я отвечу вам в ближайшее время!</h2>
      
        <div className="contacts__inner">
          {/* Форма обратной связи без инлайн-стилей */}
          <form onSubmit={handleSubmit} className="contacts__form">
            <input 
              type="text" 
              name="name" 
              placeholder="Ваше имя" 
              value={formData.name} 
              onChange={handleChange} 
              required 
              className="contacts__input"
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Ваш Email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              className="contacts__input"
            />
            <textarea 
              name="message" 
              placeholder="Ваше сообщение..." 
              value={formData.message} 
              onChange={handleChange} 
              required 
              className="contacts__textarea"
            />
            <button type="submit" className="contacts__button button">Отправить</button>
            {submitted && <p className="contacts__success">✨ Сообщение успешно отправлено (проверьте консоль)!</p>}
          </form>

          {/* Прямые ссылки */}
          <div className="contacts__socials">
            <h3>Или пишите напрямую:</h3>
            <a href="mailto:v33311@yandex.ru" className="contacts__link">v33311@yandex.ru</a>
            <a href="https://t.me" className="contacts__link" target="_blank" rel="noreferrer">Telegram</a>
            <a href="https://github.com/Bay336" className="contacts__link" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </section>
    </div>
  </>
  );
}
