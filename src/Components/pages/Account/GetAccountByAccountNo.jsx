import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Table } from 'react-bootstrap';
import NavBar from '../../Common/NavBar';
import axiosInstance from '../../../utils/axiosInstance';

const GetAccountByNumber = () => {
  const [accountNo, setAccountNo] = useState('');
  const [accountData, setAccountData] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchAccountDetails = async () => {
    setMessage('');
    setError('');
    setAccountData(null);

    if (!accountNo.trim()) {
      setError('Please enter a valid Account Number');
      return;
    }

    try {
      const response = await axiosInstance.get(`/accounts/getAccountByAccountNo/${accountNo}`);
      setMessage(response.data.message);
      setAccountData(response.data.accountDetails);
    } catch (err) {
      console.error('Error fetching account details:', err.response);
      const errMsg =
        err.response?.data?.message || err.response?.data || 'Failed to fetch account details';
      setError(errMsg);
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="p-4 shadow">
              <h4 className="text-center mb-4 text-primary fw-bold">🔍 Get Account By Number</h4>

              <Form.Group className="mb-3">
                <Form.Label><strong>Account Number</strong></Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter Account Number"
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                />
              </Form.Group>

              <div className="d-grid mb-3">
                <Button variant="primary" onClick={fetchAccountDetails}>
                  Fetch Details
                </Button>
              </div>

              {message && <Alert variant="success">{message}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}

              {accountData && (
                <Table striped bordered hover className="mt-4">
                  <tbody>
                    <tr><th>Account Number</th><td>{accountData.accountNo}</td></tr>
                    <tr><th>Account Type</th><td>{accountData.accountType}</td></tr>
                    <tr><th>Balance</th><td>{accountData.balance}</td></tr>
                    <tr><th>IFSC Code</th><td>{accountData.ifscCode}</td></tr>
                    <tr><th>Bank Name</th><td>{accountData.bankName}</td></tr>
                    <tr><th>Status</th><td>{accountData.isActive ? 'Active' : 'Inactive'}</td></tr>
                    <tr><th>Created At</th><td>{accountData.createdAt}</td></tr>
                    <tr><th>Customer ID</th><td>{accountData.customerId}</td></tr>
                    <tr><th>Customer Name</th><td>{accountData.customerName}</td></tr>
                  </tbody>
                </Table>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default GetAccountByNumber;
