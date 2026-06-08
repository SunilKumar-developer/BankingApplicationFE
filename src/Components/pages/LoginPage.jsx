import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const payload = {
      userName: username,
      password: password
    };

    try {
      const response = await axiosInstance.post('api/auth/login', payload);

      // Destructure token and fullName from response
      const { token, fullName, customerId } = response.data;

      if (!token || !fullName) {
        throw new Error('Invalid response: token or fullName missing');
      }

      localStorage.setItem('token', token);
      localStorage.setItem('fullName', fullName);
      localStorage.setItem('customerId', customerId);


      console.log('Login success:', fullName);
      navigate('/home');
    } catch (error) {
      alert('Login failed. Please check your credentials.');
      console.error('Login error:', error);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-color">
      <div className="row w-100">
        <div className="logo-image col-md-4 offset-md-4">
          <div className="p-4 rounded shadow">
            <div className="text-center mb-3">
              <img
                className="logo-image"
                src="/mib_logo.png"
                alt="MIB Logo"
                style={{ width: '80px', height: '80px' }}
              />
            </div>

            <h3 className="text-center mb-4 fw-bold" style={{ color: 'gold' }}>
              Login to MIB
            </h3>

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label htmlFor="username" className="form-label fw-bold text-warning">
                  👤 Username
                </label>
                <input
                  type="text"
                  className="form-control logo-image"
                  id="username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-bold text-warning">
                  🔑 Password
                </label>
                <input
                  type="password"
                  className="form-control logo-image"
                  id="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="logo-image btn-gold d-grid col-6 mx-auto">
                Login
              </button>

              <p className="mt-3 text-center gold fw-bold">
                Don't Have an Account?{' '}
                <Link className="gold gold:hover" to="/register">
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
