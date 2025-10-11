import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { MdMailOutline } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FiMapPin, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import styles from "./Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // send the message to whatsapp
    const whatsappLink = `https://wa.me/7076278768?$text=${
      (formData.name, formData.subject, formData.message)
    }`;
    // window.location.href = whatsappLink;
    window.open(whatsappLink, "_blank");

    // send the message to email
    const mailToLink = `mailto:adeyinkaolagunju16@gmail.com?subject=${
      (formData.name, formData.subject)
    }&body=${formData.message}`;
    window.location.href = mailToLink;

    console.log("Form submitted:", formData);
    // Handle form submission here
    alert("Thank you for your message! We will attend to it soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  }

  const contactMethods = [
    {
      icon: <MdMailOutline />,
      title: "Email",
      value: "adeyinkaolagunju16@gmail.com",
    },
    {
      icon: <FaPhoneAlt />,
      title: "Phone",
      value: "0803 422 7575",
    },
    {
      icon: <FiMapPin />,
      title: "Location",
      value: "Old Bodija,Ibadan, Oyo State, Nigeria.",
    },
  ];

  return (
    <section id="contact" className={styles.contact}>
      <Container>
        <h2 className={styles.sectionTitle}>Get In Touch</h2>

        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <p className={styles.contactDescription}>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio
              pariatur cupiditate quaerat repellat saepe provident, quas, facere
              ab eligendi sequi aliquid minima ad nobis, deserunt fugit cum
              suscipit exercitationem iure!
            </p>
          </div>

          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={styles.formControl}
                    required
                  />
                </div>
              </Col>
              <Col md={6}>
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={styles.formControl}
                    required
                  />
                </div>
              </Col>
            </Row>

            <div className={styles.formGroup}>
              <label htmlFor="subject" className={styles.formLabel}>
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className={styles.formControl}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.formLabel}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write message"
                className={`${styles.formControl} ${styles.textarea}`}
                required
              />
            </div>

            <button
              type="submit"
              className={`btn-primary-custom ${styles.submitButton}`}
            >
              Send Message
            </button>
          </form>

          <div className={styles.contactMethods}>
            {contactMethods.map((method, index) => (
              <div key={index} className={styles.contactMethod}>
                <div className={styles.contactIcon}>{method.icon}</div>
                <h3 className={styles.contactMethodTitle}>{method.title}</h3>
                <p className={styles.contactMethodValue}>{method.value}</p>
              </div>
            ))}
          </div>

          <div className={styles.socialLinks}>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FiFacebook size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FaWhatsapp size={24} />
            </a>
            <a href="#" className={styles.socialLink}>
              <FiTwitter size={24} />
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <FiInstagram size={24} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
