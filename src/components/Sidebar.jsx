import { Link } from 'react-router-dom'

export default function Sidebar({collapsed, onToggle}){
  return (
    <aside className={`bg-white border-r ${collapsed ? 'w-16' : 'w-64'} hidden md:block`}>
      <div className="h-16 flex items-center justify-between px-4 border-b">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">H</div>
          {!collapsed && <span className="font-semibold">HSL Labs</span>}
        </div>
        <button onClick={onToggle} className="p-1 rounded bg-gray-100">⇆</button>
      </div>

      <nav className="p-4 space-y-2">
        <Link to="/" className="block p-2 rounded hover:bg-gray-100">Dashboard</Link>
        <Link to="/patients" className="block p-2 rounded hover:bg-gray-100">Patients</Link>
        <a className="block p-2 rounded hover:bg-gray-100">Inventory</a>
        <a className="block p-2 rounded hover:bg-gray-100">Billing</a>
      </nav>
    </aside>
  )
}
