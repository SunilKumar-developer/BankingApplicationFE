import React, { useState } from 'react';
import { Container, Form, Button, Alert, Row, Col, Card, Table } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const ActivateAccount = () => {
  const [custId, setCustId] = useState('');
  const [customerData, setCustomerData] = useState(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchCustomerDetails = async () => {
    setError('');
    setCustomerData(null);
    setSuccessMsg('');
    try {
      const response = await axiosInstance.get(`/accounts/getFullCustomerDetails/${custId}`);
      setCustomerData(response.data);
    } catch (err) {
      setError('Customer not found. Please check the ID.');
    }
  };

  const activateAccount = async () => {
    setError('');
    setSuccessMsg('');
    try {
      const response = await axiosInstance.put(`accounts/activateAccByCustId/${custId}`);
      setSuccessMsg(response.data.message);
      setCustomerData(null);
      setCustId('');
    } catch (err) {
      setError('Activation failed. Please try again later.');
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

        <Container className="my-5">
          <Row className="justify-content-center">
            <Col md={8}>
              <Card className="p-4 shadow rounded">
                <h3 className="text-center text-primary mb-4">Activate Customer Account</h3>

                <Form.Group controlId="custId" className="mb-3">
                  <Form.Label>Enter Customer ID</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Customer ID"
                    value={custId}
                    onChange={(e) => setCustId(e.target.value)}
                  />
                </Form.Group>

                <div className="d-flex justify-content-between">
                  <Button variant="info" onClick={fetchCustomerDetails} disabled={!custId.trim()}>
                    Fetch Details
                  </Button>
                  <Button
                    variant="success"
                    onClick={activateAccount}
                    disabled={!customerData}
                  >
                    Activate Account
                  </Button>
                </div>

                {error && <Alert className="mt-3" variant="danger">{error}</Alert>}
                {successMsg && <Alert className="mt-3" variant="success">{successMsg}</Alert>}

                {customerData && (
                  <div className="mt-4">
                    <h5>Customer Details</h5>
                    <Table bordered>
                      <tbody>
                        <tr><td>Full Name</td><td>{customerData.fullName}</td></tr>
                        <tr><td>Email</td><td>{customerData.email}</td></tr>
                        {/* <tr><td>Account No<td>{customerData.accountNumber}</td></td></tr> */}
                        {/* <tr><td>Status</td><td>{customerData.accountStatus}</td></tr> */}
                      </tbody>
                    </Table>

                    <h6 className="mt-3">Account:</h6>
                    {customerData.accounts && customerData.accounts.length > 0 ? (
                      <Table striped bordered>
                        <thead>
                          <tr>
                            <th>Account No</th>
                            <th>Type</th>
                            <th>Balance</th>
                            <th>Active</th>
                            <th>ATM Card Active</th>
                          </tr>
                        </thead>
                        <tbody>
                          {customerData.accounts.map((acc, idx) => (
                            <tr key={idx}>
                              <td>{acc.accountNumber}</td>
                              <td>{acc.accountType}</td>
                              <td>{acc.balance}</td>
                              <td>{acc.active ? 'Yes' : 'No'}</td>
                              <td>{acc.atmCard?.isActive ? 'Yes' : 'No'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    ) : (
                      <p>No account details found.</p>
                    )}
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default ActivateAccount;