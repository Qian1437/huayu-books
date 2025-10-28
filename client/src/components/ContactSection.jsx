import { useState } from 'react';
import axios from 'axios';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();

    // 简单校验
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields.' });
      return;
    }

    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      await axios.post('http://localhost:4000/api/contact', form, {
        headers: { 'Content-Type': 'application/json' },
      });
      setStatus({ type: 'ok', text: 'Thanks! We have received your message.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: 'Server error. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  // 纯展示的联系方式卡片 + 表单
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact Us</h2>

      <div className="cards">
        <div className="card">
          <div className="card-emoji">📞</div>
          <h4>Phone</h4>
          <p>+41 44 123 45 67</p>
        </div>
        <div className="card">
          <div className="card-emoji">✉️</div>
          <h4>Email</h4>
          <p>hello@huayu-books.ch</p>
        </div>
        <div className="card">
          <div className="card-emoji">📍</div>
          <h4>Address</h4>
          <p>Zurich, Switzerland</p>
        </div>
      </div>

      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={onChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
          required
        />
        <textarea
          name="message"
          rows={5}
          placeholder="Message"
          value={form.message}
          onChange={onChange}
          required
        />
        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Send'}
        </button>

        {status.text && (
          <p
            className="form-status"
            style={{ color: status.type === 'error' ? '#d33' : '#2c7' }}
          >
            {status.text}
          </p>
        )}
      </form>

      {/* 备选：如果你想邮件客户端打开而不是发后端，可用 mailto。保留参考： */}
      {/* <a href={`mailto:hello@huayu-books.ch?subject=Message from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}`}>Send via Email</a> */}
    </section>
  );
}
