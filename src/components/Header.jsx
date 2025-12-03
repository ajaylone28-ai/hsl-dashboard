export default function Header({onToggle}){
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button onClick={onToggle} className="md:hidden p-2 border rounded">☰</button>
          <h1 className="text-lg font-semibold">Daily Operations Dashboard</h1>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={()=>alert('No new notifications')} className="px-3 py-2 rounded bg-gray-100">Notifications</button>
          <button onClick={()=>alert('Profile clicked')} className="px-3 py-2 rounded bg-blue-600 text-white">Profile</button>
        </div>
      </div>
    </header>
  )
}
