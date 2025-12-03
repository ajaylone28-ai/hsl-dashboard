import { useState } from 'react';

export default function ActionTable(){
  const [rows,setRows]=useState([
    {task:'Inventory Check',assigned:'Sam',priority:'High',status:'Pending'},
    {task:'Patient Intake',assigned:'Rita',priority:'Medium',status:'In Progress'},
    {task:'Billing Review',assigned:'Amit',priority:'High',status:'Pending'},
    {task:'Training Session',assigned:'Nina',priority:'Low',status:'Completed'}
  ]);

  const markDone = (i)=>{
    setRows(prev=>{
      const copy=[...prev];
      copy[i]={...copy[i], status:'Completed'};
      return copy;
    });
  }

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Task</th>
            <th className="p-3 text-left">Assigned To</th>
            <th className="p-3 text-left">Priority</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r,i)=>(
            <tr key={i} className="border-t">
              <td className="p-3">{r.task}</td>
              <td className="p-3">{r.assigned}</td>
              <td className="p-3">{r.priority}</td>
              <td className="p-3">{r.status}</td>
              <td className="p-3"><button onClick={()=>markDone(i)} className="text-blue-600">Mark Done</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
