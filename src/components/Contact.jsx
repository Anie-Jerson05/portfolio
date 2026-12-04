import React, { useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const [status, setStatus] = useState("");
  async function send(e) {
    e.preventDefault();
    let f = e.currentTarget;
    let {
      VITE_EMAILJS_SERVICE_ID: s,
      VITE_EMAILJS_TEMPLATE_ID: t,
      VITE_EMAILJS_PUBLIC_KEY: k,
    } = import.meta.env;
    if (!s || !t || !k) {
      setStatus("Configure EmailJS in your .env file before sending.");
      return;
    }
    setStatus("Sending...");
    try {
      await emailjs.sendForm(s, t, f, { publicKey: k });
      f.reset();
      setStatus("Message sent successfully!");
      setTimeout(() => {
        setStatus("");
      }, 2000);
    } catch {
      setStatus("Unable to send. Please email me directly.");
    }
  }
  return (
    <form className="form" onSubmit={send}>
      <div className="fields">
        <label>
          Name
          <input name="from_name" required placeholder="Your name" />
        </label>
        <label>
          Email
          <input
            name="reply_to"
            type="email"
            required
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" required placeholder="Subject" />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="5"
          required
          placeholder="Write your message..."
        />
      </label>
      <button className="button">Send message ↗</button>
      <small>{status}</small>
    </form>
  );
}

export default Contact;
