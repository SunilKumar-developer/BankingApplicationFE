import React, { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';
import { jwtDecode } from 'jwt-decode';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';
// import { useParams } from 'react-router-dom';

const CreateAccountPage = () => {
  // const { customerId } = useParams();

  const [customerId, setCustomerId] = useState('');
  const [accountType, setAccountType] = useState('');
  const [balance, setBalance] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');
  let roles = [];

  if (token) {
    try {
      const decoded = jwtDecode(token);
      console.log("Decoded JWT:", decoded);
      roles = decoded.authorities || decoded.role || [];
    } catch (err) {
      console.error("Error decoding JWT:", err);
    }
  }

  if (typeof roles === 'string') {
    roles = [roles];
  }

  const isAuthorized = roles.includes('ROLE_BANK_MANAGER') || roles.includes('ROLE_BANK_STAFF');

  const handleCreateAccount = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const payload = {
      customerId,
      accountType,
      balance,
      email,
    };

    try {
      const response = await axiosInstance.post(
        `/accounts/createAccountWithCustomerId/${customerId}`,
        payload
      );
      setMessage(response.data.message);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Account creation failed.');
    }
  };

  if (!isAuthorized) {
    return (
      <Alert variant="danger" className="mt-5 mx-4">
        You are not authorized to access this page.
        <pre className="mt-3 bg-light p-2">
          {JSON.stringify({ roles }, null, 2)}
        </pre>
      </Alert>
    );
  }

  return (
    <>
    <NavBar/>
    <div className="bg-color">

    <div className="container mt-5">
      <h2 className="mb-4 text-center text-success">Create Bank Account</h2>

      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleCreateAccount} className="border rounded p-4 shadow">
        <Form.Group className="mb-3">
          <Form.Label>Customer Id</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter customer Id"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Account Type</Form.Label>
          <Form.Select
            value={accountType}
            onChange={(e) => setAccountType(e.target.value)}
            required
          >
            <option value="">-- Select Account Type --</option>
            <option value="SAVINGS">Savings</option>
            <option value="CURRENT">Current</option>
            <option value="SALARY">Salary</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Initial Deposit</Form.Label>
          <Form.Control
            type="number"
            placeholder="Enter initial balance"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            min="0"
            required
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Registered Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter customer's email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="w-100 fw-bold">
          Create Account
        </Button>
      </Form>
    </div>
    </div>
    </>
  );
};

export default CreateAccountPage;
