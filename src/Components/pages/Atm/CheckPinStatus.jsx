import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import { useNavigate } from 'react-router-dom';
import NavBar from '../../Common/NavBar';

const CheckPinStatus = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [pinChanged, setPinChanged] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const checkPinStatus = async () => {
    setError('');
    setPinChanged(null);
    if (!cardNumber.trim()) {
      setError('Please enter a valid card number');
      return;
    }

    try {
      const response = await axiosInstance.get(`/atm/check-pin-status/${cardNumber}`);
      setPinChanged(response.data);
    } catch (err) {
      setError('Failed to check PIN status. Please try again.');
    }
  };

  const handleChangePin = () => {
    navigate(`/change-pin`);
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow rounded">
              <h4 className="text-center text-primary mb-4">🔍 Check ATM PIN Status</h4>

              <Form.Group controlId="cardNumber" className="mb-3">
                <Form.Label>Enter ATM Card Number</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </Form.Group>

              <div className="d-grid mb-3">
                <Button variant="info" onClick={checkPinStatus}>
                  Check PIN Status
                </Button>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}

              {pinChanged !== null && (
                <>
                  {pinChanged ? (
                    <Alert variant="success">PIN has already been changed.</Alert>
                  ) : (
                    <>
                      <Alert variant="warning">PIN has not been changed yet.</Alert>
                      <div className="d-grid">
                        <Button variant="success" onClick={handleChangePin}>
                          Go to Change PIN Page
                        </Button>
                      </div>
                    </>
                  )}
                </>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default CheckPinStatus;
