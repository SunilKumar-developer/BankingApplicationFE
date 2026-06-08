import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card, Table } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const ATMWithdrawPage = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [pin, setPin] = useState('');
  const [amount, setAmount] = useState('');
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState('');
  const [transactionDetails, setTransactionDetails] = useState(null);

  const handleWithdraw = async (e) => {
    e.preventDefault();
    setMessage('');
    setVariant('');
    setTransactionDetails(null);

    try {
      const response = await axiosInstance.post('/transactions/withdraw-atm', {
        cardNumber,
        pin,
        amount,
        otp,
      });

      setTransactionDetails(response.data);
      setMessage('ATM Withdrawal Successful!');
      setVariant('success');

      setCardNumber('');
      setPin('');
      setAmount('');
      setOtp('');
    } catch (err) {
      setMessage(err?.response?.data || 'ATM Withdrawal failed. Please try again.');
      setVariant('danger');
    }
  };

  const handleSendOtp = async () => {
    try {
      if (!cardNumber) {
        setMessage('Please enter ATM card number first.');
        setVariant('warning');
        return;
      }

      const response = await axiosInstance.post('/transactions/send-otp/atm', null, {
        params: { cardNumber },
      });

      setMessage(response.data);
      setVariant('info');
    } catch (error) {
      setMessage('Failed to send OTP. Please try again.');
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
              <h4 className="text-center text-primary mb-4">ATM Withdrawal</h4>
              <Form onSubmit={handleWithdraw}>
                <Row>
                  <Form.Label><strong>ATM Card Number</strong></Form.Label>
                  <Col md={8}>
                  <Form.Group className="mb-3">
                  <div className="d-flex gap-2">
                    <Form.Control
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Enter card number"
                      required
                    />
                  </div>
                  </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Button variant="secondary" onClick={handleSendOtp}>
                      Send OTP
                    </Button>
                    </Col>
                </Row>
                
                <Form.Group className="mb-3">
                  <Form.Label><strong>PIN</strong></Form.Label>
                  <Form.Control
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter 4-digit PIN"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><strong>Amount</strong></Form.Label>
                  <Form.Control
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter withdrawal amount"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><strong>OTP</strong></Form.Label>
                  <Form.Control
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button type="submit" variant="primary">Withdraw</Button>
                </div>
              </Form>

              {message && (
                <Alert variant={variant} className="mt-3">
                  {message}
                </Alert>
              )}

              {transactionDetails && (
                <div className="mt-4">
                  <h6 className="text-success">Transaction Details</h6>
                  <Table bordered size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Transaction ID</strong></td>
                        <td>{transactionDetails.transactionId}</td>
                      </tr>
                      <tr>
                        <td><strong>Account</strong></td>
                        <td>{transactionDetails.fromAccountNo}</td>
                      </tr>
                      <tr>
                        <td><strong>Amount</strong></td>
                        <td>₹{transactionDetails.amount}</td>
                      </tr>
                      <tr>
                        <td><strong>Mode</strong></td>
                        <td>{transactionDetails.transactionMode}</td>
                      </tr>
                      <tr>
                        <td><strong>Available Balance</strong></td>
                        <td>₹{transactionDetails.updatedBalance}</td>
                      </tr>
                    </tbody>
                  </Table>
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default ATMWithdrawPage;
