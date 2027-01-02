import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export async function sendEmail({ name, contact, message = '', source }) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error('Не заданы ключи EmailJS в файле .env');
  }

  const trimmedContact = contact.trim();
  const trimmedMessage = message.trim();

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      title: source,
      name: name.trim(),
      email: trimmedContact,
      message: [trimmedMessage, `Контакт: ${trimmedContact}`]
        .filter(Boolean)
        .join('\n'),
      time: new Date().toLocaleString('ru-RU'),
    },
    { publicKey: PUBLIC_KEY }
  );
}

