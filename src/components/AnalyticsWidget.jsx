import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const sampleData = {
  labels,
  datasets: [
    {
      label: 'Series 1',
      data: [12,19,8,15,22,9,17],
      tension: 0.3,
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37,99,235,0.1)',
    }
  ]
}

export default function AnalyticsWidget({title, type='line'}) {
  return (
    <div className="bg-white p-4 rounded-xl border shadow-sm h-56">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold">{title}</h3>
        <span className="text-xs text-gray-400">Last 7 days</span>
      </div>
      <div className="h-40">
        {type==='bar' ? <Bar data={sampleData} /> : <Line data={sampleData} />}
      </div>
    </div>
  )
}
