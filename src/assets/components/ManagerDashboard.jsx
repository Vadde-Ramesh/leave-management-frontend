// ===================== frontend/src/components/ManagerDashboard.js =====================
import  { useEffect, useState } from 'react';
import { getPendingLeaves, approveLeave, rejectLeave } from '../api/LeaveApi';

function ManagerDashboard() {
  const [leaves, setLeaves] = useState([]);

  const fetchLeaves = () => {
    getPendingLeaves().then(res => setLeaves(res.data));
  };

  useEffect(() => { fetchLeaves(); }, []);

  const handleApprove = (id) => { approveLeave(id).then(fetchLeaves); };
  const handleReject = (id) => { rejectLeave(id).then(fetchLeaves); };

  return (
    <div>
      <h2>Manager Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Employee</th>
            <th>Type</th>
            <th>Start</th>
            <th>End</th>
            <th>Reason</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l.id}>
              <td>{l.employee.name}</td>
              <td>{l.type}</td>
              <td>{l.startDate}</td>
              <td>{l.endDate}</td>
              <td>{l.reason}</td>
              <td>
                <button onClick={() => handleApprove(l.id)}>Approve</button>
                <button onClick={() => handleReject(l.id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManagerDashboard;