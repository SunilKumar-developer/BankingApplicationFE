import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Row, Col, Table } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const ReactivateCustomer = () => {
  const [customerId, setCustomerId] = useState('');
  const [customerData, setCustomerData] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchCustomer = async () => {
    setMessage('');
    setError('');
    setCustomerData(null);

    if (!customerId.trim()) {
      setError('Customer ID is required');
      return;
    }
      try {
      const response = await axiosInstance.get(`/customers/getCustomer/${customerId}`);
      setCustomerData(response.data); 
    } catch (err) {
      const errMsg = err.response?.data || 'Customer not found.';
      setError(typeof errMsg === 'string' ? errMsg : 'Error fetching customer');
    }
  };

  const handleReactivate = async () => {
    setMessage('');
    setError('');
    try {
      const response = await axiosInstance.put(`/customers/reactivate/${customerId}`);
      setMessage(response.data);
      setCustomerData(null);
      setCustomerId('');
    } catch (err) {
      const errMsg = err.response?.data || 'Reactivation failed.';
      setError(typeof errMsg === 'string' ? errMsg : 'Error during reactivation');
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">
        
      <Container className="mt-5 pt-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="p-4 shadow-sm">
              <h4 className="text-center mb-4 text-primary">🔁 Reactivate Customer Account</h4>

              <Form.Group className="mb-3">
                <Form.Label><strong>Customer ID</strong></Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                />
              </Form.Group>

              <div className="d-grid mb-3">
                <Button variant="primary" onClick={fetchCustomer}>
                  Fetch Customer Details
                </Button>
              </div>

              {customerData && (
                <>
                  <Table striped bordered hover>
                    <tbody>
                      <tr><th>Name</th><td>{customerData.fullName}</td></tr>
                      <tr><th>Email</th><td>{customerData.email}</td></tr>
                      <tr><th>Status</th><td>{customerData.accountStatus}</td></tr>
                      <tr><th>Mobile</th><td>{customerData.mobileNo}</td></tr>
                    </tbody>
                  </Table>
                  <div className="d-grid">
                    <Button variant="success" onClick={handleReactivate}>
                      ✅ Reactivate Account
                    </Button>
                  </div>
                </>
              )}

              {message && <Alert variant="success" className="mt-3">{message}</Alert>}
              {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default ReactivateCustomer;
