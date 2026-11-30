'use client';
import { useState } from 'react';
import { SERVICES, whatsappUrl } from '../lib/site';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState('');
  function onSubmit(e) {
    e.preventDefault();
    const text = `Halo Nopee Project, nama saya ${name || '-'}. Saya butuh bantuan untuk ${service}. ${message}`;
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label htmlFor="cf-name">Nama Anda</label>
      <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Anda" required />
      <label htmlFor="cf-service">Layanan yang dibutuhkan</label>
      <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)}>
        {SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
      </select>
      <label htmlFor="cf-message">Pesan</label>
      <textarea id="cf-message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ceritakan kebutuhan Anda..." required />
      <button type="submit">Kirim via WhatsApp</button>
    </form>
  );
}
