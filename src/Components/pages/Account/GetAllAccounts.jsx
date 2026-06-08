import React, { useEffect, useState } from 'react';
import { Alert, Card, Col, Container, Row, Table } from 'react-bootstrap';
import NavBar from '../../Common/NavBar';
import axiosInstance from '../../../utils/axiosInstance';

const GetAllAccounts = () => {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await axiosInstance.get('/accounts/getAllAccount');
        setAccounts(response.data.accounts || []);
        setMessage(response.data.message);
      } catch (err) {
        const errMsg = err.response?.data?.message || 'Failed to fetch accounts';
        setError(errMsg);
      }
    };

    fetchAccounts();
  }, []);

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={12}>
            <Card className="p-4 shadow">
              <h4 className="text-center mb-4 text-primary fw-bold">🏦 All Bank Accounts</h4>

              {message && <Alert variant="success">{message}</Alert>}
              {error && <Alert variant="danger">{error}</Alert>}

              <Table striped bordered hover responsive>
                <thead className='pb-3 text-center'>
                  <tr>
                    <th>Account No</th>
                    <th>Account Type</th>
                    <th>Balance</th>
                    <th>IFSC Code</th>
                    <th>Bank Name</th>
                    <th>Status</th>
                    <th>Email</th>
                    <th>Customer Id</th>
                    <th>Customer Name</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.length > 0 ? (
                    accounts.map((acc) => (
                      <tr key={acc.accountNo}>
                        <td>{acc.accountNo}</td>
                        <td>{acc.accountType}</td>
                        <td>{acc.balance}</td>
                        <td>{acc.ifscCode}</td>
                        <td>{acc.bankName}</td>
                        <td>{acc.isActive ? 'Active' : 'Inactive'}</td>
                        <td>{acc.email}</td>
                        <td>{acc.customer?.customerId || 'N/A'}</td>
                        <td>{acc.customer?.fullName || 'N/A'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center">
                        No account records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Card>
          </Col>
        </Row>
      </Container>
      </div>
    </>
  );
};

export default GetAllAccounts;



