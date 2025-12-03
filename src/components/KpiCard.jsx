export default function KpiCard({title, value, change}){
  return (
    <div className="bg-white p-5 rounded-xl border shadow-sm">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
      <p className="text-green-600 text-sm">{change}</p>
    </div>
  )
}
