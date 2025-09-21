// ===================== frontend/src/components/LeaveHistory.js =====================
import { useEffect, useState } from 'react';
import { getEmployeeLeaves } from '../api/LeaveApi';

function LeaveHistory({ empId }) {
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    getEmployeeLeaves(empId).then(res => setLeaves(res.data));
  }, [empId]);

  return (
    <div>
      <h3>Leave History</h3>
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            <th>Reason</th>
            <th>Working Days</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l.id}>
              <td>{l.type}</td>
              <td>{l.startDate}</td>
              <td>{l.endDate}</td>
              <td>{l.status}</td>
              <td>{l.reason}</td>
              <td>{l.workingDays}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeaveHistory;
