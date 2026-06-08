import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/contact', formData); // Adjust to match your backend
      setStatus({ type: 'success', message: 'Your message has been sent!' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to send. Please try again later.' });
    }
  };

  return (
    <Container className="my-5">
      <Row className="mb-4 text-center">
        <Col>
          <h2 className="text-primary">Contact Us</h2>
          <p>Reach out to us with your queries or feedback.</p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col md={6}>
          <h5>📍 Address</h5>
          <p>123 MIB Street, Financial City, Chennai, Tamil Nadu - 600001</p>
          <h5>📞 Phone</h5>
          <p>+91 98765 43210</p>
          <h5>✉️ Email</h5>
          <p>support@mibbank.com</p>
          <iframe
            src="https://www.google.com/maps/embed?pb=..." // Replace with your map link
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="location"
          ></iframe>
        </Col>

        <Col md={6}>
          <h5>📨 Enquiry Form</h5>
          {status.message && (
            <Alert variant={status.type === 'success' ? 'success' : 'danger'}>
              {status.message}
            </Alert>
          )}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control name="subject" value={formData.subject} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={4} name="message" value={formData.message} onChange={handleChange} required />
            </Form.Group>
            <Button type="submit" variant="primary">Send Message</Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default ContactPage;
