import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const ActivateATMCardPage = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState('');

  const handleActivate = async (e) => {
    e.preventDefault();
    setMessage('');
    setVariant('');

    if (!cardNumber.trim()) {
      setMessage('Card number is required.');
      setVariant('danger');
      return;
    }

    try {
      const response = await axiosInstance.post(`/atm/activate/${cardNumber}`);
      setMessage(response.data);
      setVariant(response.data.includes('successfully') ? 'success' : 'info');
    } catch (err) {
      setMessage('Failed to activate the ATM card.');
      setVariant('danger');
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow-sm rounded">
              <h4 className="text-center mb-4 text-primary">Activate ATM Card</h4>
              <Form onSubmit={handleActivate}>
                <Form.Group className="mb-3" controlId="cardNumber">
                  <Form.Label>ATM Card Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter card number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </Form.Group>
                <div className="d-grid">
                  <Button variant="success" type="submit">
                    Activate
                  </Button>
                </div>
              </Form>
              {message && (
                <Alert variant={variant} className="mt-3">
                  {message}
                </Alert>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default ActivateATMCardPage;
