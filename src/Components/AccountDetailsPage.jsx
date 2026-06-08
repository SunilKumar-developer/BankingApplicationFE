
import React, { useEffect, useState } from 'react';
import { Container, Card, Row, Col, Spinner, Button } from 'react-bootstrap';
import axiosInstance from '../utils/axiosInstance';
import NavBar from './Common/NavBar';
import { FaArrowLeft, FaUniversity, FaRupeeSign, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const AccountDetails = () => {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const customerId = localStorage.getItem('customerId');
    axiosInstance
      .get(`/accounts/getFullCustomerDetails/${customerId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then((res) => {
        setAccount(res.data.accounts[0]); // assuming one account per customer
      })
      .catch((err) => {
        console.error('Error fetching account details:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const renderStatus = (flag) =>
    flag ? (
      <span className="text-success fw-bold"><FaCheckCircle className="me-1" />Active</span>
    ) : (
      <span className="text-danger fw-bold"><FaTimesCircle className="me-1" />Inactive</span>
    );

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-primary fw-bold d-flex align-items-center">
            <FaUniversity className="me-2" />
            Account Details
          </h2>
          <Button variant="outline-primary" onClick={() => navigate(-1)}>
            <FaArrowLeft className="me-1" /> Back
          </Button>
        </div>

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : account ? (
          // <Card className="shadow-lg border-0 rounded-4 p-4 bg-light">
          //   <Row className="mb-4">
          //     <Col md={6}>
          //       <h6 className="text-secondary">Account Number</h6>
          //       <p className="fw-semibold text-dark">{account.accountNumber}</p>
          //     </Col>
          //     <Col md={6}>
          //       <h6 className="text-secondary">Account Type</h6>
          //       <p className="fw-semibold text-dark">{account.accountType}</p>
          //     </Col>
          //   </Row>

          //   <Row className="mb-4">
          //     <Col md={6}>
          //       <h6 className="text-secondary">Balance</h6>
          //       <p className="fw-bold text-success">
          //         <FaRupeeSign className="me-1" />
          //         {account.balance}
          //       </p>
          //     </Col>
          //     <Col md={6}>
          //       <h6 className="text-secondary">Account Status</h6>
          //       {renderStatus(account.active)}
          //     </Col>
          //   </Row>

          //   <Row>
          //     <Col md={6}>
          //       <h6 className="text-secondary">ATM Status</h6>
          //       {renderStatus(account.atmCard?.isActive)}
          //     </Col>
          //   </Row>
          // </Card>
          <Card className="card-style">
            <Row className="mb-4">
              <Col md={6}>
                <h6 className="section-title">Account Number</h6>
                <p className="section-value">{account.accountNumber}</p>
              </Col>
              <Col md={6}>
                <h6 className="section-title">Account Type</h6>
                <p className="section-value">{account.accountType}</p>
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <h6 className="section-title">Balance</h6>
                <p className="fw-bold text-success">
                  <FaRupeeSign className="me-1" />
                  {account.balance}
                </p>
              </Col>
              <Col md={6}>
                <h6 className="section-title">Account Status</h6>
                {renderStatus(account.active)}
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <h6 className="section-title">ATM Status</h6>
                {renderStatus(account.atmCard?.isActive)}
              </Col>
            </Row>
          </Card>
        ) : (
          <div className="text-center text-danger mt-5">
            Unable to fetch account details. Please try again later.
          </div>
        )}
      </Container>
      </div>
    </>
  );
};

export default AccountDetails;
