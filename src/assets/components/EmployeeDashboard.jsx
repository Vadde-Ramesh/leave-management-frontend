// ===================== frontend/src/components/EmployeeDashboard.js =====================
import LeaveForm from './LeaveForm';
import LeaveHistory from './LeaveHistory';

function EmployeeDashboard() {
  const empId = 1; // hardcoded for demo; in real app get from auth context
  return (
    <div>
      <h2>Employee Dashboard</h2>
      <LeaveForm empId={empId} />
      <LeaveHistory empId={empId} />
    </div>
  );
}

export default EmployeeDashboard;