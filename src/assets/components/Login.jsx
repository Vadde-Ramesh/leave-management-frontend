import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginEmployee } from '../api/LeaveApi'; // import the API call

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }

    loginEmployee(email, password)
      .then((res) => {
        const employee = res.data;
        if (employee.role === 'MANAGER') {
          navigate('/manager');
        } else {
          // optionally store user in localStorage
          localStorage.setItem('employee', JSON.stringify(employee));
          navigate('/employee');
        }
      })
      .catch(() => {
        alert('Invalid email or password');
      });
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        placeholder='Email'
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        type='password'
        placeholder='Password'
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
