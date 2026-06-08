import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col, Modal, Table } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const DeleteCustomer = () => {
  const [customerId, setCustomerId] = useState('');
  const [customerData, setCustomerData] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);

  const fetchCustomerDetails = async () => {
    setMessage('');
    setError('');
    try {
      const response = await axiosInstance.get(`/customers/getCustomer/${customerId}`);
      setCustomerData(response.data);
    } catch (err) {
      setCustomerData(null);
      setError('Customer not found. Please check the ID.');
    }
  };

  const handleDelete = async () => {
    setError('');
    setMessage('');
    try {
      const response = await axiosInstance.delete(`/customers/delete/${customerId}`);
      setMessage(response.data);
      setCustomerData(null);
      setCustomerId('');
      setShowModal(false);
    } catch (err) {
      setError(err.response?.data || 'Failed to delete customer. Please try again.');
      setShowModal(false);
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">
        
      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow">
              <h3 className="text-center text-danger mb-4">Delete Customer</h3>

              <Form.Group className="mb-3" controlId="custId">
                <Form.Label>Enter Customer ID</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Customer ID"
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                />
              </Form.Group>

              <div className="d-flex justify-content-between mb-3">
                <Button variant="info" onClick={fetchCustomerDetails} disabled={!customerId.trim()}>
                  Fetch Details
                </Button>

                <Button
                  variant="danger"
                  disabled={!customerData}
                  onClick={() => setShowModal(true)}
                >
                  Delete Customer
                </Button>
              </div>

              {error && <Alert variant="danger">{error}</Alert>}
              {message && <Alert variant="success">{message}</Alert>}

              {customerData && (
                <div className="mt-4">
                  <h5>Customer Details</h5>
                  <Table bordered>
                    <tbody>
                      <tr><td>Full Name</td><td>{customerData.fullName}</td></tr>
                      <tr><td>Email</td><td>{customerData.email}</td></tr>
                      <tr><td>Role</td><td>{customerData.role}</td></tr>
                    </tbody>
                  </Table>
                </div>
              )}
            </Card>
          </Col>
        </Row>

        {/* Delete Confirmation Modal */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Delete</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            Are you sure you want to delete this customer? This may either:
            <ul>
              <li>Deactivate if account/ATM exists</li>
              <li>Permanently delete if no account/ATM exists</li>
            </ul>
            <strong>This action cannot be undone!</strong>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Confirm Delete
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
      </div>
    </>
  );
};

export default DeleteCustomer;
