import { useState, useEffect, useCallback } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import './CallbackModal.scss';

const CallbackModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleResetAndClose = useCallback(() => {
    if (isLoading) return;

    setIsSubmitted(false);
    setError(null);
    setFormData({ name: '', phone: '', comment: '' });
    onClose();
  }, [isLoading, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleResetAndClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleResetAndClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
          subject: 'Новая заявка на обратный звонок', // Тема письма, которое придет вам
          ...formData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
      } else {
        throw new Error(data.message || 'Ошибка при отправке заявки');
      }
    } catch (err) {
      setError(err.message || 'Не удалось отправить заявку. Проверьте интернет и попробуйте снова.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={handleResetAndClose} role="dialog" aria-modal="true">
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal__close"
          onClick={handleResetAndClose}
          disabled={isLoading}
          aria-label="Закрыть окно"
        >
          <AiOutlineClose />
        </button>

        {isSubmitted ? (
          <div className="modal__success">
            <h3 className="modal__title">Заявка принята!</h3>
            <p className="modal__text">
              Спасибо, {formData.name}. Мы свяжемся с вами по номеру {formData.phone} в ближайшее время.
            </p>
            <button
              type="button"
              className="modal__submit-btn"
              onClick={handleResetAndClose}
            >
              Отлично
            </button>
          </div>
        ) : (
          <>
            <h3 className="modal__title">Обратный звонок</h3>
            <p className="modal__subtitle">
              Оставьте ваши контакты, и наш специалист перезвонит вам в течение 15 минут.
            </p>

            <form className="modal__form" onSubmit={handleSubmit}>
              <label className="modal__field">
                <span>Ваше имя *</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Иван Иванов"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </label>

              <label className="modal__field">
                <span>Телефон *</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+7 (999) 000-00-00"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isLoading}
                  required
                />
              </label>

              <label className="modal__field">
                <span>Комментарий</span>
                <textarea
                  name="comment"
                  rows="3"
                  placeholder="Удобное время для звонка или вопрос..."
                  value={formData.comment}
                  onChange={handleChange}
                  disabled={isLoading}
                />
              </label>

              {error && <p className="modal__error">{error}</p>}

              <button
                type="submit"
                className="modal__submit-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Отправка...' : 'Отправить заявку'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default CallbackModal;

