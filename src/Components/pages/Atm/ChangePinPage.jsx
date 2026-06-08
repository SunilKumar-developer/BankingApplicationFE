import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const ChangePinPage = () => {
//   const { cardNumber: routeCardNumber } = useParams(); 
  const [cardNumber, setCardNumber] = useState('');
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState(''); // success or danger

  const handleChangePin = async (e) => {
    e.preventDefault();
    setMessage('');
    setVariant('');
    if (!cardNumber || !oldPin || !newPin) {
      setMessage('All fields are required.');
      setVariant('danger');
      return;
    }

    try {
      const response = await axiosInstance.post('/atm/change-pin', null, {
        params: {
          cardNumber,
          oldPin,
          newPin,
        },
      });

      setMessage(response.data);
      setVariant(response.data.includes('successfully') ? 'success' : 'danger');
    } catch (err) {
      setMessage('Something went wrong while changing PIN.');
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
            <Card className="p-4 shadow rounded">
              <h4 className="text-center text-primary mb-4">🔐 Change ATM PIN</h4>

              <Form onSubmit={handleChangePin}>
                <Form.Group className="mb-3" controlId="cardNumber">
                  <Form.Label>Card Number</Form.Label>
                  <Form.Control
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="Enter card number"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="oldPin">
                  <Form.Label>Old PIN</Form.Label>
                  <Form.Control
                    type="password"
                    value={oldPin}
                    onChange={(e) => setOldPin(e.target.value)}
                    placeholder="Enter old PIN"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="newPin">
                  <Form.Label>New PIN</Form.Label>
                  <Form.Control
                    type="password"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="Enter new PIN"
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="success">
                    Change PIN
                  </Button>
                </div>
              </Form>

              {message && <Alert className="mt-3" variant={variant}>{message}</Alert>}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default ChangePinPage;
