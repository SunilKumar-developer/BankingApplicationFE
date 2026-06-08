
import React, { useEffect, useState } from 'react';
import { Card, Button, Form, Alert, Container, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import { jwtDecode } from 'jwt-decode';
import NavBar from '../../Common/NavBar';

const GetCustomerById = () => {
  const [customerId, setCustomerId] = useState('');
  const [customer, setCustomer] = useState(null);
  const [error, setError] = useState('');
  const [roles, setRoles] = useState([]);
  const [loggedCustomerId, setLoggedCustomerId] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        const roleList = decoded?.authorities || [];
        const userId = decoded?.customerId || decoded?.sub;

        setRoles(roleList);
        setLoggedCustomerId(userId);

        if (roleList.includes('ROLE_CUSTOMER')) {
          setCustomerId(userId);
        }
      } catch (err) {
        console.error('Invalid token or decoding failed', err);
        setError('Authentication error. Please log in again.');
      }
    } else {
      setError('User not authenticated');
    }
  }, []);

  const fetchCustomer = async () => {
    setError('');
    setCustomer(null);

    if (roles.includes('ROLE_CUSTOMER') && customerId !== loggedCustomerId) {
      setError("You are not allowed to view other customers' details.");
      return;
    }

    try {
      const response = await axiosInstance.get(`/customers/getCustomer/${customerId}`);
      setCustomer(response.data);
    } catch (err) {
      if (err.response?.status === 403) {
        setError("Unauthorized access to this customer's details.");
      } else {
        setError(err.response?.data?.message || 'Error fetching customer details');
      }
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">
        
      <Container className="mt-5 pt-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="p-4 shadow-lg rounded">
              <h4 className="text-center mb-4 text-primary">🔍 Get Customer By ID</h4>

              <Form.Group className="mb-3">
                <Form.Label><strong>Customer ID</strong></Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  disabled={roles.includes('ROLE_CUSTOMER')}
                />
                {roles.includes('ROLE_CUSTOMER') && (
                  <Form.Text className="text-muted">
                    You can only view your own details.
                  </Form.Text>
                )}
              </Form.Group>

              <div className="d-grid">
                <Button variant="success" onClick={fetchCustomer}>
                  Fetch Customer
                </Button>
              </div>

              {error && <Alert variant="danger" className="mt-3">{error}</Alert>}

              {customer && (
                <Card className="mt-4 p-3 bg-light border-info">
                  <h5 className="text-info">Customer Details</h5>
                  <hr />
                  <p><strong>ID:</strong> {customer.customerId}</p>
                  <p><strong>Full Name:</strong> {customer.fullName}</p>
                  <p><strong>Email:</strong> {customer.email}</p>
                  <p><strong>Mobile No:</strong> {customer.mobileNo}</p>
                  <p><strong>PAN No:</strong> {customer.panNo}</p>
                  <p><strong>Gender:</strong> {customer.gender}</p>
                  <p><strong>Date of Birth:</strong> {customer.dob}</p>
                  <p><strong>Address:</strong> {customer.address}</p>
                  <p><strong>Status:</strong> {customer.active ? 'Active' : 'Inactive'}</p>
                </Card>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default GetCustomerById;
