import { useState } from 'react';

export default function SmartFilters(){
  const [status,setStatus]=useState('All');
  const [dept,setDept]=useState('All');
  const [date,setDate]=useState('');

  const apply = ()=>{
    alert(`Applied filters:\nStatus: ${status}\nDept: ${dept}\nDate: ${date}`);
  }

  return (
    <div className="bg-white p-4 rounded-xl border shadow-sm flex flex-wrap gap-3 items-center">
      <select className="p-2 border rounded" value={status} onChange={e=>setStatus(e.target.value)}>
        <option>All</option><option>Pending</option><option>Completed</option>
      </select>

      <select className="p-2 border rounded" value={dept} onChange={e=>setDept(e.target.value)}>
        <option>All</option><option>Intake</option><option>Billing</option>
      </select>

      <input type="date" className="p-2 border rounded" value={date} onChange={e=>setDate(e.target.value)} />

      <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded">Apply</button>
    </div>
  )
}
