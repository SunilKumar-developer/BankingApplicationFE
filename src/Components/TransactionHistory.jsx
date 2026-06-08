import React, { useEffect, useState } from 'react';
import { Container, Card, Spinner, Table, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import NavBar from './Common/NavBar';
import { FaArrowLeft } from 'react-icons/fa';

const TransactionHistory = () => {
  const { customerId } = useParams();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axiosInstance
      .get(`/transactions/customer/${customerId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then((res) => {
        setTransactions(res.data);
      })
      .catch((err) => {
        console.error('Error fetching transactions:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [customerId]);

  const formatDate = (isoString) => {
  if (!isoString) return 'N/A';
  const date = new Date(isoString);
  if (isNaN(date)) return 'Invalid';
  return date.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

  return (
    <>
      <NavBar />
      <div className="bg-color">
      <Container className="mt-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="text-primary fw-bold d-flex align-items-center px-2">
            💰Transaction History
          </h3>
          <div className='pe-3'>
            <Button
              variant="outline-primary"
              size="sm"
              className="me-2"
              onClick={() => navigate(-1)}
            >
            <FaArrowLeft/>Back
            </Button>
          </div>
          </div>
        {/* <Row className="mb-2">
          <Col>
            <h2 className="text-primary fw-bold text-center">💰 Transaction History</h2>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col>
            <Button variant="outline-primary" onClick={() => navigate(-1)}>
              <FaArrowLeft className="me-2" />
              Back
            </Button>
          </Col>
        </Row> */}

        {loading ? (
          <div className="text-center mt-5">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : transactions.length > 0 ? (
          <Card className="shadow-lg border-0 rounded-4 p-3">
            <Table striped hover responsive className="text-center align-middle">
              <thead className="table-primary">
                <tr>
                  <th>S.No</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Type</th>
                  <th>Mode</th>
                  <th>Balance After</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn, index) => (
                  <tr key={txn.transactionId}>
                    <td>{index + 1}</td>
                    <td>{formatDate(txn.transactionDate)}</td>
                    <td className="fw-bold text-success">₹{txn.amount}</td>
                    <td>{txn.transactionType}</td>
                    <td>{txn.transactionMode}</td>
                    <td>₹{txn.balanceAfterTransaction}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>
        ) : (
          <div className="text-center text-muted mt-4">
            No transactions found for this customer.
          </div>
        )}
      </Container>
      </div>
    </>
  );
};

export default TransactionHistory;
