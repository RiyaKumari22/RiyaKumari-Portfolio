import React from "react";
import "../styles/Contact.css";
import "boxicons/css/boxicons.min.css";
import contact from "../content/contact.json";

const Contact = () => (
  <section id="contact" className="contact">
    <h2 className="heading">Get In <span>Touch</span></h2>
    <p className="contact-message">{contact.message}</p>
    <div className="contact-container">
      <div className="contact-info">
        <h3>Contact Information</h3>
        <p><i className="bx bxs-envelope"></i> Email: {contact.email}</p>
        <p><i className="bx bxs-phone"></i> Phone: {contact.phone}</p>
        <div className="social-icons">
          <a href={`mailto:${contact.email}`} target="_blank" rel="noopener noreferrer" className="gmail"><i className="bx bxl-gmail"></i></a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer"><i className="bx bxl-linkedin"></i></a>
          <a href={contact.github} target="_blank" rel="noopener noreferrer"><i className="bx bxl-github"></i></a>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
