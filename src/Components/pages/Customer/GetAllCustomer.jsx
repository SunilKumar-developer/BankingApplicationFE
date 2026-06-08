import React, { useEffect, useState } from 'react';
import axiosInstance from '../../../utils/axiosInstance';
import { Container, Table, Spinner, Alert } from 'react-bootstrap';
import NavBar from '../../Common/NavBar';

const GetAllCustomersPage = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCustomers = async () => {
    try {
      const response = await axiosInstance.get('/customers/getAllCustomer');
      setCustomers(response.data);
    } catch (err) {
      setError('Failed to fetch customers. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <>
      <NavBar />
      <div className="bg-color">
        
      <Container className="mt-5">
        <h3 className="text-center text-primary mb-4">All Registered Customers</h3>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <Table striped bordered hover responsive className='text-center'>
            <thead >
              <tr >
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Mobile No</th>
                <th>Address</th>
                <th>DOB</th>
                <th>Gender</th>
                <th>Account Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.length > 0 ? (
                customers.map((cust) => (
                  <tr key={cust.customerId}>
                    <td>{cust.customerId}</td>
                    <td>{cust.fullName}</td>
                    <td>{cust.email}</td>
                    <td>{cust.mobileNo}</td>
                    <td>{cust.address}</td>
                    <td>{cust.dob}</td>
                    <td>{cust.gender}</td>
                    <td>{cust.accountStatus}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No customers found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        )}
      </Container>
      </div>
    </>
  );
};

export default GetAllCustomersPage;
