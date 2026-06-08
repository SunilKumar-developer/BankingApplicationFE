
import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import axios from 'axios';

const SendOtpModal = ({ show, handleClose }) => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = async () => {
    try {
      const response = await axios.post(
        `http://localhost:8080/customers/send-otp?email=${encodeURIComponent(email)}`);
      setMessage(response.data || 'OTP sent successfully.');
    } catch (err) {
      setMessage('Error: Failed to send OTP.');
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Send OTP</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form.Group>
          <Form.Label>Email Address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>
        {message && <p className="mt-3 text-info">{message}</p>}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
        <Button variant="primary" onClick={handleSend}>Send OTP</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SendOtpModal;
