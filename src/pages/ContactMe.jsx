// src/pages/ContactMe.jsx
import React, { useState, useEffect } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import AOS from 'aos';
import { useTheme, getContrastingColor } from '../context/ThemeContext.jsx';

import '../css/styles.css';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactMe() {
  const { setWaveColor } = useTheme();
  const [validated, setValidated] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const sectionColor = 'rgb(65, 144, 248)';

  useEffect(() => {
    // 1. Initialize AOS animation library
    AOS.init();

    // 2. Set page body background color
    const originalBg = document.body.style.backgroundColor;
    document.body.style.transition = 'background-color 0.4s ease';
    document.body.style.backgroundColor = sectionColor;

    // 3. Automatically calculate and update contrasting wave color
    setWaveColor(getContrastingColor(sectionColor));

    // Cleanup when leaving page
    return () => {
      document.body.style.backgroundColor = originalBg;
    };
  }, [setWaveColor, sectionColor]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.stopPropagation();
    } else {
      // Handle form submission logic here (e.g., EmailJS or backend submission)
      console.log('Form Submitted:', formData);
      alert('Thank you! Your message has been sent.');
      setFormData({ name: '', email: '', message: '' });
      setValidated(false);
      return;
    }

    setValidated(true);
  };

  return (
    <section id="contact" className="contactSection py-5 text-light">
      <Container
        fluid
        data-aos="fade-up"
        data-aos-delay="400"
        data-aos-duration="1000"
      >
        <h2 className="contactmeHeading text-center inter-font mt-5 mb-5">
          <strong>Contact Me</strong>
        </h2>

        <Form
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
          className="mx-auto"
          style={{ maxWidth: '600px' }}
        >
          <Form.Group className="mb-3" controlId="name">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid">
              Please enter your name.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid" id="emailFeedback">
              Please enter a valid email address.
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="message">
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid">
              Please enter a message.
            </Form.Control.Feedback>
          </Form.Group>

          <div className="text-center">
            <Button type="submit" variant="primary">
              Send Message
            </Button>
          </div>
        </Form>
      </Container>
    </section>
  );
}

export default ContactMe;