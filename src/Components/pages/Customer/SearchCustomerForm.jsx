import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';
import { useNavigate } from 'react-router-dom';

const UpdateCustomerPage = () => {
  const [customerId, setCustomerId] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!customerId.trim()) {
      alert('Please enter a valid Customer ID');
      return;
    }

    try {
      setLoading(true);
      await axiosInstance.get(`/customers/getCustomer/${customerId}`); // test call
      navigate(`/edit-customer/${customerId}`);
    } catch (error) {
      alert('Customer not found or fetch failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="shadow">
              <Card.Body>
                <h4 className="text-center mb-4 text-primary">Edit Customer Details</h4>
                <Form onSubmit={handleSearch}>
                  <Form.Group className="mb-3">
                    <Form.Label>Enter Customer ID</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="e.g. CUS1234"
                      value={customerId}
                      onChange={(e) => setCustomerId(e.target.value)}
                      required
                    />
                  </Form.Group>
                  <div className="text-center">
                    <Button variant="primary" type="submit" disabled={loading}>
                      {loading ? 'Fetching...' : 'Continue'}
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

export default UpdateCustomerPage;
