import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Spinner, Row, Col, Alert, Button, Badge } from 'react-bootstrap';
import axiosInstance from '../utils/axiosInstance';
import NavBar from './Common/NavBar';
import { FaUserCircle, FaArrowLeft, FaEdit } from 'react-icons/fa';

const CustomerDetails = () => {
  const { customerId } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance
      .get(`/customers/getCustomer/${customerId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then((response) => {
        setCustomer(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching customer:', error);
        setError('Failed to load customer details.');
        setLoading(false);
      });
  }, [customerId]);

  const renderStatusBadge = (status) => {
    return (
      <Badge bg={status === 'Active' ? 'success' : 'danger'} className="ms-2">
        {status || 'N/A'}
      </Badge>
    );
  };

  const handleEdit = () => {
    navigate(`/edit-customer/${customerId}`);
  };

  const formatDob = (dobStr) => {
  if (!dobStr) return 'N/A';
  try {
    const date = new Date(dobStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  } catch {
    return dobStr;
  }
};


  return (
    <>
      <NavBar />
      <div className="bg-color min-vh-100 py-5">

      <Container className="py-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-primary fw-bold d-flex align-items-center">
                  <FaUserCircle className="me-2" />
                  Customer Profile
                </h3>
                <div>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => navigate(-1)}
                  >
                    <FaArrowLeft className="me-1" />
                    Back
                  </Button>
                  <Button variant="outline-success" size="sm" onClick={handleEdit}>
                    <FaEdit className="me-1" />
                    Edit
                  </Button>
                </div>
              </div>
        {loading ? (
          <div className="d-flex justify-content-center mt-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : error ? (
          <Alert variant="danger" className="text-center">{error}</Alert>
        ) : (
          <Card className="shadow-lg border-0 rounded-4 bg-light p-3">
            <Card.Body>
              {/* <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-primary fw-bold d-flex align-items-center">
                  <FaUserCircle className="me-2" />
                  Customer Profile
                </h3>
                <div>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => navigate(-1)}
                  >
                    <FaArrowLeft className="me-1" />
                    Back
                  </Button>
                  <Button variant="outline-success" size="sm" onClick={handleEdit}>
                    <FaEdit className="me-1" />
                    Edit
                  </Button>
                </div>
              </div> */}

              <Row className="fs-5 text-dark">
                <Col md={6} className="mb-3">
                  <p><strong>Customer ID:</strong> {customer.customerId}</p>
                  <p><strong>Full Name:</strong> {customer.fullName}</p>
                  <p><strong>Email:</strong> {customer.email}</p>
                  <p><strong>Mobile No:</strong> {customer.mobileNo}</p>
                </Col>
                <Col md={6} className="mb-3">
                  <p><strong>DOB:</strong> {formatDob(customer.dob)}</p>
                  <p><strong>Gender:</strong> {customer.gender}</p>
                  <p><strong>Address:</strong> {customer.address}</p>
                  <p>
                    <strong>Account Status:</strong>
                    {renderStatusBadge(customer.accountStatus)}
                  </p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        )}
      </Container>
      </div>
    </>
  );
};

export default CustomerDetails;
