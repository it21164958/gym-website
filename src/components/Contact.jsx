import React, { useState } from "react";
import "./Contact.css";
import contactImg from "../assets/contact.jpg";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [messages, setMessages] = useState([]);
  const [success, setSuccess] = useState(false); 

  // handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    // add message
    setMessages([...messages, form]);

    // show success message
    setSuccess(true);

    // clear form
    setForm({
      name: "",
      email: "",
      message: "",
    });

    // hide after 3 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  // delete message
  const handleDelete = (index) => {
    const updated = messages.filter((_, i) => i !== index);
    setMessages(updated);
  };

  return (
    <section id="contact" className="contact">
      {/* LEFT IMAGE */}
      <div className="contact-left">
        <img src={contactImg} alt="gym" />
      </div>

      {/* RIGHT SIDE */}
      <div className="contact-right">
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Enter your message"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Submit</button>
        </form>

        {/* SUCCESS MESSAGE */}
        {success && (
          <p className="success-msg">Message sent successfully!</p>
        )}

        {/* MESSAGE LIST */}
        <div className="message-list">
          {messages.map((msg, index) => (
            <div className="message-card" key={index}>
              <h4>{msg.name}</h4>
              <p>{msg.email}</p>
              <p>{msg.message}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(index)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;