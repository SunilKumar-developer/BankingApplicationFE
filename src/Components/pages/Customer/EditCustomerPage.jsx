// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Form, Button, Container, Card } from 'react-bootstrap';
// import axiosInstance from '../../../utils/axiosInstance';

// const EditCustomerPage = () => {
//   const { customerId } = useParams();
//   const navigate = useNavigate();

//   const [customerData, setCustomerData] = useState(null);
//   const [formData, setFormData] = useState({
//     fullName: '',
//     mobileNo: '',
//     email: '',
//     panNo: '',
//     address: '',
//     dob:'',
//     gender:'',
//     userName:''

//   });

//   // Fetch customer data on mount
//   useEffect(() => {
//     axiosInstance.get(`/customers/getCustomer/${customerId}`)
//       .then((res) => {
//         const customer = res.data;
//         const formattedDob = customer.dob ? new Date(customer.dob).toISOString().split('T')[0]:'';
//         setCustomerData(res.data);
//         setFormData({
//           fullName: res.data.fullName || '',
//           mobileNo: res.data.mobileNo || '',
//           email: res.data.email || '',
//           panNo: res.data.panNo || '',
//           address: res.data.address || '',
//           // dob: res.data.dob || '',
//           dob:formattedDob,
//           gender: res.data.gender || '',
//           userName: res.data.userName || ''
//         });
//       })
//       .catch((err) => {
//         console.error("Error fetching customer:", err);
//         alert("Customer not found");
//         navigate("/"); // redirect if needed
//       });
//   }, [customerId, navigate]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleUpdate = (e) => {
//     e.preventDefault();
//     axiosInstance.put(`/customers/update/${customerId}`, formData)
//       .then(() => {
//         alert('Customer updated successfully!');
//         navigate(`/view-customer/${customerId}`); // adjust route as needed
//       })
//       .catch((err) => {
//         console.error("Update error:", err);
//         alert('Failed to update customer');
//       });
//   };

//   if (!customerData) return <p className="text-center mt-4">Loading...</p>;

//   return (
//     <Container className="mt-4">
//       <Card className="p-4">
//         <h2 className="mb-4 text-center">Edit Customer: {customerId}</h2>
//         <Form onSubmit={handleUpdate}>
//           <Form.Group className="mb-3">
//             <Form.Label>Full Name</Form.Label>
//             <Form.Control
//               type="text"
//               name="fullName"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Mobile Number</Form.Label>
//             <Form.Control
//               type="text"
//               name="mobileNo"
//               value={formData.mobileNo}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Email</Form.Label>
//             <Form.Control
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>PAN Number</Form.Label>
//             <Form.Control
//               type="text"
//               name="panNo"
//               value={formData.panNo}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Address</Form.Label>
//             <Form.Control
//               type="text"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>DOB</Form.Label>
//             <Form.Control
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Gender</Form.Label>
//               <Form.Select
//                 name="gender"
//                 value={formData.gender}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select Gender</option>
//                 <option value="Male">Male</option>
//                 <option value="Female">Female</option>
//                 <option value="Other">Other</option>
//             </Form.Select>
//             </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>User Name</Form.Label>
//             <Form.Control
//               type="text"
//               name="userName"
//               value={formData.userName}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <div className="text-center">
//             <Button variant="primary" type="submit">Update</Button>
//           </div>
//         </Form>
//       </Card>
//     </Container>
//   );
// };

// export default EditCustomerPage;

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Form, Button, Row, Col, Spinner } from 'react-bootstrap';
import axiosInstance from '../../../utils/axiosInstance';
import { FaArrowLeft } from 'react-icons/fa';

const EditCustomerPage = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();

  const [customerData, setCustomerData] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNo: '',
    email: '',
    panNo: '',
    address: '',
    dob: '',
    gender: '',
    userName: ''
  });

  useEffect(() => {
    axiosInstance.get(`/customers/getCustomer/${customerId}`)
      .then((res) => {
        const customer = res.data;
        const formattedDob = customer.dob ? new Date(customer.dob).toISOString().split('T')[0] : '';
        setCustomerData(customer);
        setFormData({
          fullName: customer.fullName || '',
          mobileNo: customer.mobileNo || '',
          email: customer.email || '',
          panNo: customer.panNo || '',
          address: customer.address || '',
          dob: formattedDob,
          gender: customer.gender || '',
          userName: customer.userName || ''
        });
      })
      .catch((err) => {
        console.error("Error fetching customer:", err);
        alert("Customer not found");
        navigate("/");
      });
  }, [customerId, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axiosInstance.put(`/customers/update/${customerId}`, formData)
      .then(() => {
        alert('Customer updated successfully!');
        navigate(`/view-customer/${customerId}`);
      })
      .catch((err) => {
        console.error("Update error:", err);
        alert('Failed to update customer');
      });
  };

  if (!customerData) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <>
    <div className="bg-color">
        
    <Container className="mt-5">
      <Card className="p-4 shadow-lg border-0 rounded-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="text-primary fw-bold">Edit Customer: {customerId}</h3>
          <Button variant="outline-primary" onClick={() => navigate(-1)}>
            <FaArrowLeft className="me-1" /> Back
          </Button>
        </div>

        <Form onSubmit={handleUpdate}>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control
                  type="text"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>PAN Number</Form.Label>
                <Form.Control
                  type="text"
                  name="panNo"
                  value={formData.panNo}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>DOB</Form.Label>
                <Form.Control
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>User Name</Form.Label>
                <Form.Control
                  type="text"
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-center mt-4">
            <Button variant="primary" type="submit" size="lg">
              Update Customer
            </Button>
          </div>
        </Form>
      </Card>
    </Container>
      </div>
    </>
  );
};

export default EditCustomerPage;
