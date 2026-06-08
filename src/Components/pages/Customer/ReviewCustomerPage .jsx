import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Container, Button } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';

const ReviewCustomerPage = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    axiosInstance.get(`/customers/getCustomer/${customerId}`)
      .then((res) => setCustomer(res.data))
      .catch((err) => {
        console.error("Error fetching customer for review:", err);
        alert("Could not load customer data");
        navigate('/home');
      });
  }, [customerId, navigate]);

  if (!customer) return <p className="text-center mt-4">Loading...</p>;

  return (
    <>
    <div className="bg-color">
    <Container className="mt-4">
      <Card className="p-4">
        <h2 className="text-center mb-4">Review Updated Customer</h2>
        <p><strong>Full Name:</strong> {customer.fullName}</p>
        <p><strong>Mobile No:</strong> {customer.mobileNo}</p>
        <p><strong>Email:</strong> {customer.email}</p>
        <p><strong>PAN No:</strong> {customer.panNo}</p>
        <p><strong>Address:</strong> {customer.address}</p>
        <p><strong>DOB:</strong> {customer.dob}</p>
        <p><strong>Gender:</strong> {customer.gender}</p>
        <p><strong>Username:</strong> {customer.userName}</p>

        <div className="text-center mt-4">
          <Button onClick={() => navigate('/home')}>Review Complete - Go to Home</Button>
        </div>
      </Card>
    </Container>
    </div>
    </>
  );
};

export default ReviewCustomerPage;
