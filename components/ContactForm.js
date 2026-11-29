'use client';
import { useState } from 'react';
import { SERVICES, whatsappUrl } from '../lib/site';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [service, setService] = useState(SERVICES[0].name);
  const [message, setMessage] = useState('');
  function onSubmit(e) {
    e.preventDefault();
    const text = `Hello Nopee Project, my name is ${name || '-'}. I need help with ${service}. ${message}`;
    window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
  }
  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label htmlFor="cf-name">Your name</label>
      <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
      <label htmlFor="cf-service">Service needed</label>
      <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)}>
        {SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
      </select>
      <label htmlFor="cf-message">Message</label>
      <textarea id="cf-message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us what you need..." required />
      <button type="submit">Send via WhatsApp</button>
    </form>
  );
}
