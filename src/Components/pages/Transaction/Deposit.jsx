// import React, { useState } from 'react';
// import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
// import axiosInstance from '../../../utils/axiosInstance'; // Your configured axios
// import NavBar from '../../Common/NavBar';

// const DepositPage = () => {
//   const [toAccountNo, setToAccountNo] = useState('');
//   const [amount, setAmount] = useState('');
//   const [transactionMode, setTransactionMode] = useState('CASH'); // Default mode
//   const [message, setMessage] = useState('');
//   const [variant, setVariant] = useState('');
//   const [transactionDetails, setTransactionDetails] = useState(null);

//   const handleDeposit = async (e) => {
//     e.preventDefault();
//     setMessage('');
//     setVariant('');
//     setTransactionDetails(null);

//     try {
//       const response = await axiosInstance.post('/transactions/deposit', null, {
//         params: {
//           toAccountNo,
//           amount,
//           transactionMode,
//         },
//         headers: {
//         Authorization: `Bearer ${localStorage.getItem('token')}`
//       }
//       });

//       setTransactionDetails(response.data);
//       setMessage('Deposit successful!');
//       setVariant('success');
//       setToAccountNo('');
//       setAmount('');
//     } catch (err) {
//       setMessage('Deposit failed. Please check account number or try again.');
//       setVariant('danger');
//     }
//   };

//   return (
//     <>
//     <NavBar/>
//       <Container className="my-5">
//         <Row className="justify-content-center">
//           <Col md={6}>
//             <Card className="p-4 shadow rounded">
//               <h4 className="text-center text-primary mb-4">Deposit Funds</h4>
//               <Form onSubmit={handleDeposit}>
//                 <Form.Group className="mb-3">
//                   <Form.Label><strong>Account Number</strong></Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={toAccountNo}
//                     onChange={(e) => setToAccountNo(e.target.value)}
//                     placeholder="Enter account number"
//                     required
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-3">
//                   <Form.Label><strong>Amount</strong></Form.Label>
//                   <Form.Control
//                     type="number"
//                     value={amount}
//                     onChange={(e) => setAmount(e.target.value)}
//                     placeholder="Enter amount"
//                     required
//                   />
//                 </Form.Group>

//                 <Form.Group className="mb-4">
//                   <Form.Label><strong>Transaction Mode</strong></Form.Label>
//                   <Form.Select
//                     value={transactionMode}
//                     onChange={(e) => setTransactionMode(e.target.value)}
//                   >
//                     <option value="CASH">CASH</option>
//                     <option value="ONLINE">ONLINE</option>
//                     <option value="CHEQUE">CHEQUE</option>
//                     <option value="UPI">UPI</option>
//                     <option value="CARD">CARD</option>
//                     <option value="ATM">ATM</option>
//                   </Form.Select>
//                 </Form.Group>

//                 <div className="d-grid">
//                   <Button type="submit" variant="success">Deposit</Button>
//                 </div>
//               </Form>

//               {message && (
//                 <Alert className="mt-3" variant={variant}>
//                   {message}
//                 </Alert>
//               )}

//               {transactionDetails && (
//                 // <div className="mt-3">
//                 //   <h6 className="text-success">Transaction Details:</h6>    
//                 //   <ul>
//                 //     <li><strong>Transaction ID:</strong> {transactionDetails.transactionId}</li>
//                 //     <li><strong>Account:</strong> {transactionDetails.accountNumber}</li>
//                 //     <li><strong>Amount:</strong> ₹{transactionDetails.amount}</li>
//                 //     <li><strong>Mode:</strong> {transactionDetails.transactionMode}</li>
//                 //     <li><strong>Available Balance:</strong> ₹{transactionDetails.updatedBalance}</li>
//                 //   </ul>
//                 // </div>
//                 <div className="mt-3">
//                     <h6 className="text-success">Transaction Details:</h6>
//                     <table className="table table-bordered table-striped mt-2">
//                         <tbody>
//                         <tr>
//                             <th>Transaction ID</th>
//                             <td>{transactionDetails.transactionId}</td>
//                         </tr>
//                         <tr>
//                             <th>Account</th>
//                             <td>{transactionDetails.accountNumber}</td>
//                         </tr>
//                         <tr>
//                             <th>Amount</th>
//                             <td>₹{transactionDetails.amount}</td>
//                         </tr>
//                         <tr>
//                             <th>Mode</th>
//                             <td>{transactionDetails.transactionMode}</td>
//                         </tr>
//                         <tr>
//                             <th>Available Balance</th>
//                             <td>₹{transactionDetails.updatedBalance}</td>
//                         </tr>
//                         </tbody>
//                     </table>
//                 </div>
//               )}
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </>
//   );
// };

// export default DepositPage;
import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import NavBar from '../../Common/NavBar';

const DepositPage = () => {
  const [toAccountNo, setToAccountNo] = useState('');
  const [amount, setAmount] = useState('');
  const [transactionMode, setTransactionMode] = useState('CASH');
  const [message, setMessage] = useState('');
  const [variant, setVariant] = useState('');
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false); // 🔁 loading state

  const handleDeposit = async (e) => {
    e.preventDefault();
    setMessage('');
    setVariant('');
    setTransactionDetails(null);
    setIsSubmitting(true); // disable button

    try {
      const response = await axiosInstance.post('/transactions/deposit', null, {
        params: {
          toAccountNo,
          amount,
          transactionMode,
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      setTransactionDetails(response.data);
      setMessage('Deposit successful!');
      setVariant('success');
      setToAccountNo('');
      setAmount('');
    } catch (err) {
      setMessage('Deposit failed. Please check account number or try again.');
      setVariant('danger');
    } finally {
      setIsSubmitting(false); // re-enable button
    }
  };

  return (
    <>
      <NavBar />
      <div className="bg-color">

      <Container className="my-5">
        <Row className="justify-content-center">
          <Col md={6}>
            <Card className="p-4 shadow rounded">
              <h4 className="text-center text-primary mb-4">Deposit Funds</h4>
              <Form onSubmit={handleDeposit}>
                <Form.Group className="mb-3">
                  <Form.Label><strong>Account Number</strong></Form.Label>
                  <Form.Control
                    type="text"
                    value={toAccountNo}
                    onChange={(e) => setToAccountNo(e.target.value)}
                    placeholder="Enter account number"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label><strong>Amount</strong></Form.Label>
                  <Form.Control
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label><strong>Transaction Mode</strong></Form.Label>
                  <Form.Select
                    value={transactionMode}
                    onChange={(e) => setTransactionMode(e.target.value)}
                  >
                    <option value="CASH">CASH</option>
                    <option value="ONLINE">ONLINE</option>
                    <option value="CHEQUE">CHEQUE</option>
                    <option value="UPI">UPI</option>
                    <option value="CARD">CARD</option>
                    <option value="ATM">ATM</option>
                  </Form.Select>
                </Form.Group>

                <div className="d-grid">
                  <Button
                    type="submit"
                    variant="success"
                    disabled={isSubmitting} // disable when submitting
                  >
                    {isSubmitting ? 'Processing...' : 'Deposit'}
                  </Button>
                </div>
              </Form>

              {message && (
                <Alert className="mt-3" variant={variant}>
                  {message}
                </Alert>
              )}

              {transactionDetails && (
                <div className="mt-3">
                  <h6 className="text-success">Transaction Details:</h6>
                  <table className="table table-bordered table-striped mt-2">
                    <tbody>
                      <tr>
                        <th>Transaction ID</th>
                        <td>{transactionDetails.transactionId}</td>
                      </tr>
                      <tr>
                        <th>Account</th>
                        <td>{transactionDetails.accountNumber}</td>
                      </tr>
                      <tr>
                        <th>Amount</th>
                        <td>₹{transactionDetails.amount}</td>
                      </tr>
                      <tr>
                        <th>Mode</th>
                        <td>{transactionDetails.transactionMode}</td>
                      </tr>
                      <tr>
                        <th>Available Balance</th>
                        <td>₹{transactionDetails.updatedBalance}</td>
                      </tr>
                    </tbody>
                  </table>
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

export default DepositPage;
