import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EntryPage from './Components/pages/EntryPage';
import LoginPage from './Components/pages/LoginPage';
import RegisterPage from './Components/pages/Register';
import ProtectedRoute from './Components/Common/ProtectedRoute';
import PageNotFound from './Components/pages/NotFoundPage';
import GetCustomerById from './Components/pages/Customer/GetCustomerById';
import CreateAccountPage from './Components/pages/Account/CreateAccountPage';
import EditCustomerPage from './Components/pages/Customer/EditCustomerPage';
import UpdateCustomerPage from './Components/pages/Customer/SearchCustomerForm';
import RequestRoleUpdatePage from './Components/pages/Customer/RequestRoleUpdatePage';
import RoleRequestsListPage from './Components/pages/Customer/RoleRequestsPage';
import GetAllCustomersPage from './Components/pages/Customer/GetAllCustomer';
import ActivateAccount from './Components/pages/Account/ActivateAccount';
import DeleteCustomer from './Components/pages/Customer/DeleteCustomer';
import ReviewCustomerPage from './Components/pages/Customer/ReviewCustomerPage ';
import ReactivateCustomer from './Components/pages/Customer/ReactivateCustomer';
import DeactivateCustomerAccount from './Components/pages/Account/DeactivateCustomerAccount ';
import GetAccByAccNo from './Components/pages/Account/GetAccountByAccountNo';
import GetAllAccounts from './Components/pages/Account/GetAllAccounts';
import CheckPinStatus from './Components/pages/Atm/CheckPinStatus';
import ChangePinPage from './Components/pages/Atm/ChangePinPage';
import ActivateATMCardPage from './Components/pages/Atm/ActivateATMCardPage';
import Deposit from './Components/pages/Transaction/Deposit';
import WithdrawPage from './Components/pages/Transaction/WithdrawPage';
import TransferPage from './Components/pages/Transaction/TransferPage';
import ATMWithdrawPage from './Components/pages/Transaction/ATMWithdrawPage';
import { ToastContainer } from 'react-toastify';
import HomePage from './Components/HomePage'
import CustomerDetails from './Components/CustomerDetails';
import AccountDetailsPage from './Components/AccountDetailsPage';
import TransactionHistory from './Components/TransactionHistory';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EntryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />

        {/* Customer */}
        <Route path="/getCustomerById" element={<ProtectedRoute><GetCustomerById /></ProtectedRoute>} />
        <Route path="/update-customer" element={<ProtectedRoute><UpdateCustomerPage /></ProtectedRoute>} />
        <Route path="/edit-customer/:customerId" element={<ProtectedRoute><EditCustomerPage /></ProtectedRoute>} />
        <Route path="/view-customer/:customerId" element={<ReviewCustomerPage />} />
        <Route path="/role-requests" element={<ProtectedRoute><RoleRequestsListPage /></ProtectedRoute>} />
        <Route path="/request-role-update" element={<ProtectedRoute><RequestRoleUpdatePage/></ProtectedRoute>}/>
        <Route path="/get-all-customer" element={<ProtectedRoute><GetAllCustomersPage/></ProtectedRoute>}/>
        <Route path="/delete-customer" element={<ProtectedRoute><DeleteCustomer/></ProtectedRoute>}/>
        <Route path="/reactive-profile" element={<ProtectedRoute><ReactivateCustomer /></ProtectedRoute>} />
        
        {/* ATM */}
        <Route path="/pin-status" element={<ProtectedRoute><CheckPinStatus/></ProtectedRoute>} />
        <Route path="/change-pin" element={<ProtectedRoute><ChangePinPage/></ProtectedRoute>} />
        <Route path="/activate-card" element={<ProtectedRoute><ActivateATMCardPage/></ProtectedRoute>} />

        {/* Account */}
        <Route path="/activate-account" element={<ProtectedRoute><ActivateAccount/></ProtectedRoute>}/>
        <Route path="/deactivate-account" element={<ProtectedRoute><DeactivateCustomerAccount /></ProtectedRoute>} />
        <Route path="/get-account-a/c_no" element={<ProtectedRoute><GetAccByAccNo/></ProtectedRoute>} />
        <Route path="/get-all-account" element={<ProtectedRoute><GetAllAccounts/></ProtectedRoute>} />
        <Route path="/create-account" element={<ProtectedRoute><CreateAccountPage /></ProtectedRoute>} />

        {/* Transaction */} 
        <Route path="/deposit" element={<ProtectedRoute><Deposit /></ProtectedRoute>} />
        <Route path="/withdraw" element={<ProtectedRoute><WithdrawPage /></ProtectedRoute>} />
        <Route path="/money-transfer" element={<ProtectedRoute><TransferPage /></ProtectedRoute>} />
        <Route path="/withdraw-atm" element={<ProtectedRoute><ATMWithdrawPage /></ProtectedRoute>} />
        
        
        {/* Contact */}



        {/* Page Not Found */}
        <Route path="*" element={<PageNotFound />} />


        <Route path="/customer/:customerId" element={<CustomerDetails />} />
        <Route path="/account-details/:customerId" element={<AccountDetailsPage />} />
        <Route path="/transactions/:customerId" element={<TransactionHistory />} />



      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />

    </Router>
  );
}

export default App;