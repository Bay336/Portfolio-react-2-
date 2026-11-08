import { useState } from 'react';
import './Contacts.scss'; 
import Header from '../../components/Header/Header';
// ИМПОРТ: Подключаем файл с данными
import siteData from '../../siteData'; 

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  // Извлекаем контакты из общего файла данных
  const { email, emailText, telegram, github } = siteData.contacts;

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
        <section className="contacts__content container"> 
          <h1 className="contacts__title">Связаться со мной</h1>
          <h2 className="contacts__subtitle">Оставьте сообщение, и я отвечу вам в ближайшее время!</h2>
        
          <div className="contacts__inner">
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

            <div className="contacts__socials">
              <h3>Или пишите напрямую:</h3>
              
              {/* ДИНАМИЧЕСКИЕ ССЫЛКИ: Теперь берутся из siteData */}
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
