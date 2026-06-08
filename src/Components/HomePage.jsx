import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NavBar from './Common/NavBar';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
const navigate = useNavigate();
    
const handleCustomerClick = () => {
  const customerId = localStorage.getItem('customerId');
    if (customerId) {
    navigate(`/customer/${customerId}`);
    } else {
    toast.error('Customer ID not found. Please log in again.');
    }
  };

const handleAccountClick = () => {
  const customerId = localStorage.getItem('customerId');
  if (customerId) {
    navigate(`/account-details/${customerId}`);
  } else {
    toast.error('Customer ID not found. Please log in again.');
  }
};

const handleTransactionClick = () => {
  const customerId = localStorage.getItem('customerId');
  if (customerId) {
    navigate(`/transactions/${customerId}`);
  } else {
    toast.error('Customer ID not found. Please log in again.');
  }
};

  return (
    <>
      <NavBar />
      <ToastContainer position="top-center" autoClose={3000} />
      <div className="entry-left text-light min-vh-100 pt-5">
        <Container className="py-4">
          <Row className="text-center mb-5">
            <Col>
              <div className="mb-4 ">
                <img
                src="/Bank 1.png" 
                alt="Welcome Banner"
                className="img-fluid hero-image "
                style={{ maxHeight: '300px',maxWidth:'600px', borderRadius: '10px' }}
                />
              </div>
              {/* <p className="lead fw-bold">SMARTER BANKING STARTS HERE</p> */}
            </Col>
          <div className='py-2'>
          <Row className="g-3">
            <Col md={4}>
              <Card border='dark'
                className="entry-page text-dark text-center shadow"
                style={{ cursor: 'pointer' }}
                onClick={handleCustomerClick}

              >
                <Card.Body>
                  <Card.Title className="fw-bold">👥 Customer Management</Card.Title>
                  <Card.Text>Manage customer profiles and details.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card border='dark'
                className="entry-page text-dark text-center"
                style={{ cursor: 'pointer' }}
                onClick={handleAccountClick}
              >
                <Card.Body>
                  <Card.Title className="fw-bold">🏦 Account Management</Card.Title>
                  <Card.Text>View account and ATM card details.</Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card border='dark'
                className="entry-page text-dark text-center"
                style={{ cursor: 'pointer' }}
                onClick={handleTransactionClick}
              >
                <Card.Body>
                  <Card.Title className="fw-bold">💰 Transaction Management</Card.Title>
                  <Card.Text>View transaction history and recent activity.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          </div>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomePage;
