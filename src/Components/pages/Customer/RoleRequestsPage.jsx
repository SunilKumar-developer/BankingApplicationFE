import React, { useEffect, useState } from 'react';
import axiosInstance from '../../../utils/axiosInstance';
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap';
import NavBar from '../../Common/NavBar';

const RoleRequestsListPage = () => {
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get('customers/role-requests/pending');
      setRequests(response.data);
    } catch (error) {
      setMessage('Failed to fetch role requests');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      const res = await axiosInstance.put(`/customers/approve-role/${requestId}`);
      setMessage(res.data);
      fetchRequests();
    } catch (error) {
      setMessage(error.response?.data || 'Approval failed');
    }
  };

  const handleReject = async (requestId) => {
    try {
      const res = await axiosInstance.put(`/customers/reject-role/${requestId}`);
      setMessage(res.data);
      fetchRequests();
    } catch (error) {
      setMessage(error.response?.data || 'Rejection failed');
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <>
    <NavBar/>
    <div className="bg-color">

    <Container className="mt-5">
      <h3 className="text-center mb-4 text-primary">Pending Role Approval Requests</h3>

      {message && <Alert variant="info">{message}</Alert>}

      {loading ? (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      ) : (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Request ID</th>
              <th>Customer Name</th>
              <th>Requested Role</th>
              <th>Status</th>
              {/* <th>Requested At</th> */}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.length > 0 ? (
              requests.map((req) => (
                <tr key={req.requestId}>
                  <td>{req.requestId}</td>
                  <td>{req.customerFullName}</td>
                  <td>{req.requestedRole}</td>
                  <td>{req.status}</td>
                  {/* <td>{new Date(req.requestedAt).toLocaleString()}</td> */}
                  <td>
                    <Button
                      variant="success"
                      className="me-2"
                      onClick={() => handleApprove(req.requestId)}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => handleReject(req.requestId)}
                    >
                      Reject
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center">
                  No pending requests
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

export default RoleRequestsListPage;
