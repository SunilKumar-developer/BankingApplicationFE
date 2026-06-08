// import React, { useState } from 'react';
// import axiosInstance from '../../utils/axiosInstance';
// import { Link } from 'react-router-dom';
// import { Container, Row, Col, Form, Button } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// const RegisterPage = () => {
//   const [formData, setFormData] = useState({
//     fullName: '',
//     mobileNo: '',
//     email: '',
//     panNo: '',
//     dob: '',
//     gender: '',
//     address: '',
//     userName: '',
//     password: '',
//     otp: ''
//   });

//   const [otpSent, setOtpSent] = useState(false);
//   const [otpButtonText, setOtpButtonText] = useState('Send OTP');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const sendOtp = async () => {
//     const email = formData.email.trim();
//     if (!email) {
//       toast.warn('⚠️ Please enter a valid email before sending OTP.');
//       return;
//     }

//     try {
//       const response = await axiosInstance.post(
//         `customers/send-otp?email=${encodeURIComponent(email)}`
//       );
//       setOtpSent(true);
//       setOtpButtonText('Resend OTP');
//       toast.success(response.data || '✅ OTP sent successfully!');
//     } catch (error) {
//       toast.error('❌ Failed to send OTP.');
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const customerData = { ...formData };
//     delete customerData.otp;

//     try {
//       const response = await axiosInstance.post(
//         `customers/register?otp=${formData.otp}`,
//         customerData
//       );
//       toast.success('🎉 Registration successful!');
//       setFormData({
//         fullName: '',
//         mobileNo: '',
//         email: '',
//         panNo: '',
//         dob: '',
//         gender: '',
//         address: '',
//         userName: '',
//         password: '',
//         otp: ''
//       });
//       setOtpSent(false);
//       setOtpButtonText('Send OTP');
//     } catch (err) {
//       toast.error(
//         err.response?.data?.message || '❌ Registration failed. Please try again.'
//       );
//     }
//   };

//   return (
//     <Container fluid className="min-vh-100 d-flex p-0">
//       <Col md={4} className="bg-primary text-white d-flex flex-column justify-content-center align-items-center p-5">
//         <h1 className="display-4 fw-bold mb-4">MIB BANK</h1>
//         <p className="text-center px-4">
//           Create an account and start your journey with smarter banking.
//         </p>
//       </Col>

//       <Col md={8} className="bg-light d-flex align-items-center justify-content-center">
//         <div className="w-75">
//           <h3 className="fw-bold mb-4">Create an Account</h3>

//           <Form onSubmit={handleSubmit}>
//             <Row className="g-2">
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="👤 Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="👤 User Name"
//                   name="userName"
//                   value={formData.userName}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="📱 Phone Number"
//                   name="mobileNo"
//                   value={formData.mobileNo}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="email"
//                   placeholder="📧 Email Address"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Select
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="MALE">👨 Male</option>
//                   <option value="FEMALE">👩 Female</option>
//                   <option value="OTHER">⚧️ Other</option>
//                 </Form.Select>
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="📃 PAN Number"
//                   name="panNo"
//                   value={formData.panNo}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="date"
//                   name="dob"
//                   value={formData.dob}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="🏡 Address"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Form.Control
//                   type="password"
//                   placeholder="🔑 Password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                 />
//               </Col>
//               <Col md={6}>
//                 <Row className="g-1 align-items-center">
//                   <Col xs={6}>
//                     <Form.Control
//                       type="text"
//                       placeholder="🔒 OTP"
//                       name="otp"
//                       value={formData.otp}
//                       onChange={handleChange}
//                       required
//                       disabled={!otpSent}
//                     />
//                   </Col>
//                   <Col xs={6}>
//                     <Button
//                       variant="outline-primary"
//                       onClick={sendOtp}
//                       className="w-100"
//                       style={{ height: '100%' }}
//                     >
//                       {otpButtonText}
//                     </Button>
//                   </Col>
//                 </Row>
//               </Col>
//               <Col xs={12} className="d-flex align-items-center">
//                 <Form.Check type="checkbox" required label="I agree to the terms and conditions" />
//               </Col>
//               <Col xs={12} className="d-grid">
//                 <Button type="submit" variant="primary">Sign Up</Button>
//               </Col>
//             </Row>
//           </Form>

//           <div className="text-center mt-3">
//             Already have an account? <Link to="/" className="text-decoration-none">Sign In</Link>
//           </div>
//         </div>
//       </Col>
//     </Container>
//   );
// };

// export default RegisterPage;

// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Container, Row, Col, Form, Button } from 'react-bootstrap';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import axiosInstance from '../../utils/axiosInstance';

// const RegisterPage = () => {

//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     fullName: '',
//     mobileNo: '',
//     email: '',
//     panNo: '',
//     dob: '',
//     gender: '',
//     address: '',
//     userName: '',
//     password: '',
//     otp: ''
//   });

//   const [otpSent, setOtpSent] = useState(false);
//   const [otpButtonText, setOtpButtonText] = useState('Send OTP');
//   const [timer, setTimer] = useState(0);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const validateFields = () => {
//     const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
//     const mobileRegex = /^[6-9]\d{9}$/;
//     const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
//     const userNameRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

//     if (!formData.fullName.trim()) 
//       return '👤 Full name is required.';
//     if (!userNameRegex.test(formData.userName)) 
//       return '👤 Username must be at least 6 characters with letters and numbers.';
//     if (!emailRegex.test(formData.email)) 
//       return '📧 Invalid email format.';
//     if (!mobileRegex.test(formData.mobileNo)) 
//       return '📱 Invalid phone number.';
//     if (!panRegex.test(formData.panNo)) 
//       return '📃 Invalid PAN number.';
//     if (!formData.dob) 
//       return 'Date of birth is required.';
//     if (!formData.gender) 
//       return '⚧️ Gender is required.';
//     if (!formData.address.trim()) 
//       return '🏡Address is required.';
//     if (!passwordRegex.test(formData.password)) 
//       return '🔑 Password must be at least 6 characters and contain a number.';
//     if (!formData.otp.trim()) 
//       return '🔑 OTP is required.';

//     return null;
//   };

//   const sendOtp = async () => {
//     const email = formData.email.trim();
//     if (!email) {
//       toast.warn('⚠️ Please enter a valid email before sending OTP.');
//       return;
//     }

//     try {
//       const response = await axiosInstance.post(
//         `customers/send-otp?email=${encodeURIComponent(email)}`
//       );
//       setOtpSent(true);
//       setOtpButtonText('Resend OTP');
//       setTimer(300);
//       toast.success(response.data);
//     } catch (error) {
//       toast.error('❌ Failed to send OTP.');
//     }
//   };

//   useEffect(() => {
//     let interval;
//     if (timer > 0) {
//       interval = setInterval(() => {
//         setTimer((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [timer]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const error = validateFields();
//     if (error) {
//       toast.error(error);
//       return;
//     }

//     try {
//       const customerData = { ...formData };
//       delete customerData.otp;

//       await axiosInstance.post(
//         `customers/register?otp=${formData.otp}`,
//         customerData
//       );

//       toast.success('🎉 Registration successful! Login and Connect Your Bank');
//       setFormData({
//         fullName: '',
//         mobileNo: '',
//         email: '',
//         panNo: '',
//         dob: '',
//         gender: '',
//         address: '',
//         userName: '',
//         password: '',
//         otp: ''
//       });
//       setOtpSent(false);
//       setOtpButtonText('Send OTP');
//       setTimer(0);
//       setTimeout(() => navigate('/'), 3000);
//     } catch (err) {
//       toast.error('❌ Registration failed: ' + (err.response?.data || 'Unexpected error.'));
//     }
//   };

//   return (
//     <Container fluid className="min-vh-100 d-flex p-0">
//       <ToastContainer position="top-right" autoClose={3000} />
      
//       {/* Left branding section with logo */}
//       <Col md={3} className="bg-color shodow text-white d-flex flex-column justify-content-center align-items-center p-5">
//         <img
//           src="/mib_logo.png"
//           alt="MIB Logo"
//           style={{ width: '100px', height: '100px', marginBottom: '20px' }}
//         />
//         <h1 className="display-5 fw-bold mb-3">MIB</h1>
//         <p className="text-center px-4 fw-bold">Register now and take the first step towards smarter banking.</p>
//       </Col>

//       {/* Right form */}
//       <Col md={9} className="entry-left d-flex align-items-center justify-content-center gold">
//         <div className="w-75">
//           <h3 className="fw-bold mb-4">🖊️REGISTER HERE</h3>
//           <Form onSubmit={handleSubmit}>
//             <Row className="g-2">
//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   className='form-control '
//                   placeholder="👤 Full Name"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   className='form-control'
//                   placeholder="👤 Username"
//                   name="userName"
//                   value={formData.userName}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   className='form-control'
//                   placeholder="📱 Phone Number"
//                   name="mobileNo"
//                   value={formData.mobileNo}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="email"
//                   className='form-control'
//                   placeholder="📧 Email Address"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Select
//                 className='form-control '
//                   name="gender"
//                   value={formData.gender}
//                   onChange={handleChange}
//                 >
//                   <option value="">Select Gender</option>
//                   <option value="MALE">👨 Male</option>
//                   <option value="FEMALE">👩 Female</option>
//                   <option value="OTHER">⚧️ Other</option>
//                 </Form.Select>
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   className='form-control '
//                   placeholder="📃 PAN Number"
//                   name="panNo"
//                   value={formData.panNo}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="date"
//                   name="dob"
//                   className='form-control '
//                   value={formData.dob}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                   type="text"
//                   placeholder="🏡 Address"
//                   className='form-control '
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </Col>

//               <Col md={6}>
//                 <Form.Control
//                 className='form-control '
//                   type="password"
//                   placeholder="🔑 Password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </Col>
              
//               <Col md={6}>
//                 <Row className="g-1 align-items-center">
//                   <Col xs={6}>
//                     <Form.Control
//                       type="text"
//                       className='form-control' 
//                       placeholder="🔒 OTP"
//                       name="otp"
//                       value={formData.otp}
//                       onChange={handleChange}
//                       disabled={!otpSent}
//                     />
//                   </Col>
//                   <Col xs={6}>
//                     <Button
//                       variant="primary btn-gold btn-gold:hover"
//                       onClick={sendOtp}
//                       className="w-100 form-control"
//                       style={{ height: '100%' }}
//                     >
//                       {otpButtonText}
//                     </Button>
//                   </Col>
//                   {timer > 0 && (
//                     <Col xs={12} className="text-muted mt-1 text-end pe-1" style={{ fontSize: '0.9em' }}>
//                       OTP valid for: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
//                     </Col>
//                   )}
//                 </Row>
//               </Col>
             
//               <Col xs={12} className="d-grid">
//                 {/* <Button type="submit" variant="gold">Sign Up</Button> */}
//                 <Button type="submit" className=" btn-gold btn-gold:hover d-grid col-12 mx-auto">Login</Button>
//               </Col>
//             </Row>
//           </Form>
//           <div className="text-center mt-3 fw-bold">
//             <p className="mt-3 text-center gold">
//                 Already have an account? <Link className='gold gold:hover' to="/">Sign In</Link>
//             </p>
//           </div>
//         </div>
//       </Col>
//     </Container>
//   );
// };

// export default RegisterPage;

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import axiosInstance from '../../utils/axiosInstance';

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    mobileNo: '',
    email: '',
    panNo: '',
    dob: '',
    gender: '',
    address: '',
    userName: '',
    password: '',
    otp: ''
  });

  const [otpSent, setOtpSent] = useState(false);
  const [otpButtonText, setOtpButtonText] = useState('Send OTP');
  const [timer, setTimer] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setMessage('');
  };

  const validateFields = () => {
    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    const mobileRegex = /^[6-9]\d{9}$/;
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
    const userNameRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if (!formData.fullName.trim()) return '👤 Full name is required.';
    if (!userNameRegex.test(formData.userName)) return '👤 Username must be at least 6 characters with letters and numbers.';
    if (!emailRegex.test(formData.email)) return '📧 Invalid email format.';
    if (!mobileRegex.test(formData.mobileNo)) return '📱 Invalid phone number.';
    if (!panRegex.test(formData.panNo)) return '📃 Invalid PAN number.';
    if (!formData.dob) return '📅 Date of birth is required.';
    if (!formData.gender) return '⚧️ Gender is required.';
    if (!formData.address.trim()) return '🏡 Address is required.';
    if (!passwordRegex.test(formData.password)) return '🔑 Password must be at least 6 characters and contain a number.';
    if (!formData.otp.trim()) return '🔒 OTP is required.';

    return null;
  };

  const sendOtp = async () => {
    const normalizedEmail = formData.email.trim().toLowerCase();
    if (!normalizedEmail) {
      setError('⚠️ Please enter a valid email before sending OTP.');
      return;
    }

    try {
      await axiosInstance.post(`customers/send-otp?email=${encodeURIComponent(normalizedEmail)}`);
      setOtpSent(true);
      setOtpButtonText('Resend OTP');
      setTimer(300);
      setMessage('📩 OTP sent successfully.');
      // Update email to normalized value
      setFormData((prev) => ({ ...prev, email: normalizedEmail }));
    } catch (error) {
      setError('❌ Failed to send OTP.');
    }
  };

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateFields();
    if (validationError) {
      setError(validationError);
      return;
    }

    const normalizedEmail = formData.email.trim().toLowerCase();
    const customerData = {
      ...formData,
      email: normalizedEmail
    };
    delete customerData.otp;

    try {
      await axiosInstance.post(`customers/register?otp=${formData.otp}`, customerData);
      setMessage('🎉 Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError('❌ Registration failed: ' + (err.response?.data || 'Unexpected error.'));
    }
  };

  return (
    <Container fluid className="min-vh-100 d-flex p-0">
      <Col md={3} className="bg-color shodow text-white d-flex flex-column justify-content-center align-items-center p-5">
        <img src="/mib_logo.png" alt="MIB Logo" style={{ width: '100px', height: '100px', marginBottom: '20px' }} />
        <h1 className="display-5 fw-bold mb-3">MIB</h1>
        <p className="text-center px-4 fw-bold">Register now and take the first step towards smarter banking.</p>
      </Col>

      <Col md={9} className="entry-left d-flex align-items-center justify-content-center gold">
        <div className="w-75">
          <h3 className="fw-bold mb-4">🖊️ REGISTER HERE</h3>

          {error && <Alert variant="danger">{error}</Alert>}
          {message && <Alert variant="success">{message}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Row className="g-2">
              {[
                ['👤 Full Name', 'fullName', 'text'],
                ['👤 Username', 'userName', 'text'],
                ['📱 Phone Number', 'mobileNo', 'text'],
                ['📧 Email Address', 'email', 'email'],
                ['📃 PAN Number', 'panNo', 'text'],
                ['🏡 Address', 'address', 'text'],
                ['🔑 Password', 'password', 'password']
              ].map(([placeholder, name, type]) => (
                <Col md={6} key={name}>
                  <Form.Control
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={handleChange}
                    className="form-control"
                  />
                </Col>
              ))}

              <Col md={6}>
                <Form.Select name="gender" value={formData.gender} onChange={handleChange} className="form-control">
                  <option value="">Select Gender</option>
                  <option value="MALE">👨 Male</option>
                  <option value="FEMALE">👩 Female</option>
                  <option value="OTHER">⚧️ Other</option>
                </Form.Select>
              </Col>

              <Col md={6}>
                <Form.Control type="date" name="dob" value={formData.dob} onChange={handleChange} className="form-control" />
              </Col>

              <Col md={6}>
                <Row className="g-1 align-items-center">
                  <Col xs={6}>
                    <Form.Control
                      type="text"
                      name="otp"
                      placeholder="🔒 OTP"
                      value={formData.otp}
                      onChange={handleChange}
                      className="form-control"
                      disabled={!otpSent}
                    />
                  </Col>
                  <Col xs={6}>
                    <Button
                      variant="primary"
                      onClick={sendOtp}
                      className="w-100"
                      disabled={timer > 0}
                    >
                      {otpButtonText}
                    </Button>
                  </Col>
                  {timer > 0 && (
                    <Col xs={12} className="text-muted mt-1 text-end pe-1" style={{ fontSize: '0.9em' }}>
                      OTP valid for: {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
                    </Col>
                  )}
                </Row>
              </Col>

              <Col xs={12} className="d-grid">
                <Button type="submit" className="btn btn-warning d-grid col-12 mx-auto">Register</Button>
              </Col>
            </Row>
          </Form>

          <div className="text-center mt-3 fw-bold">
            <p className="mt-3 text-center gold">
              Already have an account? <Link className='gold' to="/">Sign In</Link>
            </p>
          </div>
        </div>
      </Col>
    </Container>
  );
};

export default RegisterPage;
