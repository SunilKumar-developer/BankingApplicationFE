// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import SendOtpModal from './SendOtpModal';
// import { useState } from 'react';

// const NavBar = () => {
//   const [showSendOtpModal, setShowSendOtpModal] = useState(false);  
//   const navigate = useNavigate();

//   const handleLogout = () =>{
//     localStorage.removeItem('token');
//     navigate('/');
//   };

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg bg-color fixed-top">
//         <div className="container-fluid">
//           <Link className="p-2 navbar-brand" to="/home">
//             <img className="logo-image" src="/mib_logo.png" alt="MIB Logo" style={{ width: '80px', height: '80px' }} />
//           </Link>

//           <div className="collapse navbar-collapse" id="navbarNavDropdown">
//             <ul className="navbar-nav">
//               <li className="nav-item">
//                 <Link className="nav-link active fw-bold gold" to="/home">HOME</Link>
//               </li>

//               <li className="nav-item dropdown">
//                 <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                   PROFILE
//                 </Link>
//                 <ul className="dropdown-menu">
//                   {/* <li><Link className="dropdown-item" to="/send-otp">SENT OTP</Link></li> */}
//                   {/* <li>
//                     <span className="dropdown-item" onClick={() => setShowSendOtpModal(true)}>SENT OTP</span>
//                   </li> */}
//                   <li><Link className="dropdown-item" to="/update-customer">UPDATE CUSTOMER</Link></li>
//                   <li><Link className="dropdown-item" to="/role-requests">ROLE UPDATE</Link></li>
//                   <li><Link className="dropdown-item" to="/request-role-update">REQUEST ROLE UPDATE</Link></li>
//                   {/* <li><Link className="dropdown-item" to="/reject-role">REJECT ROLE</Link></li> */}
//                   <li><Link className="dropdown-item" to="/reactive-profile">REACTIVE PROFILE</Link></li>
//                   <li><Link className="dropdown-item" to="/getCustomerById">GET CUSTOMER BY ID</Link></li>
//                   <li><Link className="dropdown-item" to="/get-all-customer">GET ALL CUSTOMER</Link></li>
//                   <li><Link className="dropdown-item" to="/delete-customer">DELETE CUSTOMER</Link></li>
//                 </ul>
//               </li>

//               <li className="nav-item dropdown">
//                 <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                   ACCOUNT
//                 </Link>
//                 <ul className="dropdown-menu">
//                   <li><Link className="dropdown-item" to="/create-account">CREATE ACCOUNT</Link></li>
//                   <li><Link className="dropdown-item" to="/get-account-a/c_no">GET ACCOUNT BY A/C NO</Link></li>
//                   <li><Link className="dropdown-item" to="/get-all-account">GET ALL ACCOUNT</Link></li>
//                   <li><Link className="dropdown-item" to="/activate-account">ACTIVATE ACCOUNT</Link></li>
//                   <li><Link className="dropdown-item" to="/deactivate-account">DE-ACTIVATE ACCOUNT</Link></li>
//                 </ul>
//               </li>

//               <li className="nav-item dropdown">
//                 <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                   ATM
//                 </Link>
//                 <ul className="dropdown-menu">
//                   <li><Link className="dropdown-item" to="/activate-card">ACTIVATE CARD</Link></li>
//                   <li><Link className="dropdown-item" to="/change-pin">CHANGE PIN</Link></li>
//                   <li><Link className="dropdown-item" to="/pin-status">PIN STATUS</Link></li>
//                 </ul>
//               </li>

//               <li className="nav-item dropdown">
//                 <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
//                   TRANSACTION
//                 </Link>
//                 <ul className="dropdown-menu">
//                   <li><Link className="dropdown-item" to="/deposit">DEPOSIT</Link></li>
//                   <li><Link className="dropdown-item" to="/withdraw">WITHDRAW</Link></li>
//                   <li><Link className="dropdown-item" to="/money-transfer">MONEY TRANSFER</Link></li>
//                   <li><Link className="dropdown-item" to="/withdraw-atm">WITHDRAW USING ATM</Link></li>
//                   {/* <li><Link className="dropdown-item" to="/transaction-otp">SENT OTP</Link></li> */}
//                 </ul>
//               </li>

//               <li className="nav-item">
//                 <Link className="nav-link active fw-bold gold" to="/contact">CONTACT</Link>
//               </li>
//               <li className="nav-item">
//                 {/* <Link className="nav-link active fw-bold gold" to="/">LOGOUT</Link> */}
//                 <span className="nav-link active fw-bold gold" style={{cursor:'pointer'}} onClick={handleLogout}>
//                   LOGOUT
//                 </span>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </nav>

//       <div style={{ paddingTop: '100px' }}></div>
//       <SendOtpModal show={showSendOtpModal} handleClose={() => setShowSendOtpModal(false)} />

//     </>
//   );
// };

// =/=/=/=/=/=/=/=/=/=/=/=/=/=/=/=/=/=/=/=/

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SendOtpModal from './SendOtpModal';

const NavBar = () => {
  const [showSendOtpModal, setShowSendOtpModal] = useState(false);
  const navigate = useNavigate();
  const fullName = localStorage.getItem('fullName');
  const customerId = localStorage.getItem('customerId');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('fullName');
    localStorage.removeItem('customerId');
    navigate('/');
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-dark fixed-top shadow">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link className="p-2 navbar-brand" to="/home">
            <img className="logo-image" src="/mib_logo.png" alt="MIB Logo" style={{ width: '80px', height: '80px' }} />
          </Link>

          {/* Nav Items */}
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link active fw-bold gold" to="/home">HOME</Link>
              </li>

              {/* PROFILE Dropdown */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  PROFILE
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/update-customer">UPDATE CUSTOMER</Link></li>
                  <li><Link className="dropdown-item" to="/role-requests">ROLE UPDATE</Link></li>
                  <li><Link className="dropdown-item" to="/request-role-update">REQUEST ROLE UPDATE</Link></li>
                  <li><Link className="dropdown-item" to="/reactive-profile">REACTIVE PROFILE</Link></li>
                  <li><Link className="dropdown-item" to="/getCustomerById">GET CUSTOMER BY ID</Link></li>
                  <li><Link className="dropdown-item" to="/get-all-customer">GET ALL CUSTOMER</Link></li>
                  <li><Link className="dropdown-item" to="/delete-customer">DELETE CUSTOMER</Link></li>
                </ul>
              </li>

              {/* ACCOUNT Dropdown */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  ACCOUNT
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/create-account">CREATE ACCOUNT</Link></li>
                  <li><Link className="dropdown-item" to="/get-account-a/c_no">GET ACCOUNT BY A/C NO</Link></li>
                  <li><Link className="dropdown-item" to="/get-all-account">GET ALL ACCOUNT</Link></li>
                  <li><Link className="dropdown-item" to="/activate-account">ACTIVATE ACCOUNT</Link></li>
                  <li><Link className="dropdown-item" to="/deactivate-account">DE-ACTIVATE ACCOUNT</Link></li>
                </ul>
              </li>

              {/* ATM Dropdown */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  ATM
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/activate-card">ACTIVATE CARD</Link></li>
                  <li><Link className="dropdown-item" to="/change-pin">CHANGE PIN</Link></li>
                  <li><Link className="dropdown-item" to="/pin-status">PIN STATUS</Link></li>
                </ul>
              </li>

              {/* TRANSACTION Dropdown */}
              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle fw-bold gold" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  TRANSACTION
                </Link>
                <ul className="dropdown-menu">
                  <li><Link className="dropdown-item" to="/deposit">DEPOSIT</Link></li>
                  <li><Link className="dropdown-item" to="/withdraw">WITHDRAW</Link></li>
                  <li><Link className="dropdown-item" to="/money-transfer">MONEY TRANSFER</Link></li>
                  <li><Link className="dropdown-item" to="/withdraw-atm">WITHDRAW USING ATM</Link></li>
                </ul>
              </li>

             
              <span className="nav-link active fw-bold gold" style={{ cursor: 'pointer' }} onClick={handleLogout}>
              LOGOUT
            </span>
            </ul>
          </div>

          {/* Welcome Section */}
          <div className="d-flex align-items-center">
            <div className="d-flex flex-column align-items-end me-3">
              {fullName && (
                <>
                  <span className="fw-bold text-warning">Welcome, {fullName}</span>
                  {customerId && (
                    <span className="text-light" style={{ fontSize: '0.75rem' }}>ID: {customerId}</span>
                  )}
                </>
              )}
            </div>

          </div>
        </div>
      </nav>

      <div style={{ paddingTop: '100px' }}></div>
      <SendOtpModal show={showSendOtpModal} handleClose={() => setShowSendOtpModal(false)} />
    </>
  );
};

export default NavBar;

