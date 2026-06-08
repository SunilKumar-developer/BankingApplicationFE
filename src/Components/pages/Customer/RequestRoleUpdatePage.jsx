import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col, Card } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const RequestRoleUpdatePage = () => {
  const [email, setEmail] = useState('');
  const [roleName, setRoleName] = useState('');
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState('info');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !roleName) {
      setMessage('Please fill all fields');
      setVariant('warning');
      return;
    }

    try {
      const response = await axiosInstance.post(`/customers/request-role-update`, null, {
        params: { email, roleName },
      });
      setMessage(response.data);
      setVariant('success');
      setEmail('');
      setRoleName('');
    } catch (error) {
      const errMsg = error.response?.data || 'Failed to send role update request';
      setMessage(errMsg);
      setVariant('danger');
    }
  };

  return (
    <>
    <NavBar/>
    <div className="bg-color">
        
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow">
            <Card.Body>
              <h4 className="text-center mb-4 text-primary">Request Role Update</h4>
              {message && <Alert variant={variant}>{message}</Alert>}

              <Form onSubmit={handleSubmit}>
                <Form.Group controlId="email" className="mb-3">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group controlId="roleSelect" className="mb-3">
                  <Form.Label>Request New Role</Form.Label>
                  <Form.Select
                    value={roleName}
                    onChange={(e) => setRoleName(e.target.value)}
                  >
                    <option value="">Select a role</option>
                    <option value="ROLE_CUSTOMER">Customer</option>
                    <option value="ROLE_BANK_STAFF">Staff</option>
                    <option value="ROLE_BANK_MANAGER">Manager</option>
                  </Form.Select>
                </Form.Group>

                <div className="text-center">
                  <Button variant="primary" type="submit">
                    Submit Request
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
      </div>
    </>
  );
};

export default RequestRoleUpdatePage;