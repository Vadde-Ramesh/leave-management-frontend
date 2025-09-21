
import './App.css'

// ===================== frontend/src/App.js =====================

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './assets/components/Login';
import EmployeeDashboard from './assets/components/EmployeeDashboard';
import ManagerDashboard from './assets/components/ManagerDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/employee' element={<EmployeeDashboard />} />
        <Route path='/manager' element={<ManagerDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

