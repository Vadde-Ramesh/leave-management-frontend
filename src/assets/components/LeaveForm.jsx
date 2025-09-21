// ===================== frontend/src/components/LeaveForm.js =====================
import  { useState } from 'react';
import { applyLeave } from '../api/LeaveApi';

function LeaveForm({ empId }) {
  const [leave, setLeave] = useState({ startDate:'', endDate:'', type:'SICK', reason:'' });

  const handleSubmit = () => {
    if(!leave.startDate || !leave.endDate || !leave.reason){
      alert('Please fill all fields');
      return;
    }
    applyLeave(empId, leave)
      .then(() => alert('Leave Applied'));
  };

  return (
    <div>
      <h3>Apply Leave</h3>
      <input type='date' onChange={e => setLeave({...leave, startDate: e.target.value})} />
      <input type='date' onChange={e => setLeave({...leave, endDate: e.target.value})} />
      <select onChange={e => setLeave({...leave, type: e.target.value})}>
        <option>SICK</option>
        <option>CASUAL</option>
        <option>ANNUAL</option>
      </select>
      <input type='text' placeholder='Reason' onChange={e => setLeave({...leave, reason: e.target.value})} />
      <button onClick={handleSubmit}>Apply</button>
    </div>
  );
}

export default LeaveForm;