export default function QuickActionsBar(){
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex justify-around z-50">
      <button onClick={()=>alert('Add Task')} className="text-blue-600">Add Task</button>
      <button onClick={()=>alert('Open Filters')} className="text-blue-600">Filter</button>
      <button onClick={()=>alert('Open Menu')} className="text-blue-600">Menu</button>
    </div>
  )
}
