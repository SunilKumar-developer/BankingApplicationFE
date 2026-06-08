import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col, Table } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const WithdrawPage = () => {
  const [accountNo, setAccountNo] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionMode, setTransactionMode] = useState('CASH');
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
      const response = await axiosInstance.post('/transactions/withdraw', {
        accountNo,
        amount,
        transactionMode,
        otp,
      });

      setTransactionDetails(response.data);
      setMessage('Withdrawal successful!');
      setVariant('success');
      setAccountNo('');
      setAmount('');
      setOtp('');
    } catch (err) {
      setMessage(err?.response?.data || 'Withdrawal failed. Please try again.');
      setVariant('danger');
    }
  };

  const handleSendOtp = async () => {
    try {
      if (!accountNo.trim()) {
        setMessage('Please enter an account number to send OTP.');
        setVariant('warning');
        return;
      }
      const response = await axiosInstance.post('/transactions/send-otp', null, {
        params: { accountNo },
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
              <h4 className="text-center text-primary mb-4">Withdraw Funds</h4>
              {message && (
                <Alert className="mt-3" variant={variant}>
                  {message}
                </Alert>
              )}
              <Form onSubmit={handleWithdraw}>
                <Form.Group className="mb-3">
                  <Form.Label><strong>Account Number</strong></Form.Label>
                  <div className="d-flex gap-2">
                    <Form.Control
                      type="text"
                      value={accountNo}
                      onChange={(e) => setAccountNo(e.target.value)}
                      placeholder="Enter account number"
                      required
                    />
                    <Button variant="secondary" onClick={handleSendOtp}>
                      Send OTP
                    </Button>
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><strong>Amount</strong></Form.Label>
                  <Form.Control
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><strong>Transaction Mode</strong></Form.Label>
                  <Form.Select
                    value={transactionMode}
                    onChange={(e) => setTransactionMode(e.target.value)}
                  >
                    <option value="CASH">CASH</option>
                    <option value="ONLINE">ONLINE</option>
                    <option value="CHEQUE">CHEQUE</option>
                    <option value="UPI">UPI</option>
                    <option value="CARD">CARD</option>
                    <option value="ATM">ATM</option>
                  </Form.Select>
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
                  <Button type="submit" variant="danger">Withdraw</Button>
                </div>
              </Form>

              

              {transactionDetails && (
                <div className="mt-4">
                  <h6 className="text-success">Transaction Details</h6>
                  <Table striped bordered hover size="sm">
                    <tbody>
                      <tr>
                        <td><strong>Transaction ID</strong></td>
                        <td>{transactionDetails.transactionId}</td>
                      </tr>
                      <tr>
                        <td><strong>Account</strong></td>
                        <td>{transactionDetails.fromAccount?.accountNo || 'N/A'}</td>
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

export default WithdrawPage;
