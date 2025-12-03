import KpiCard from '../components/KpiCard'
import AnalyticsWidget from '../components/AnalyticsWidget'
import SmartFilters from '../components/SmartFilters'
import ActionTable from '../components/ActionTable'
import QuickActionsBar from '../components/QuickActionsBar'

export default function Dashboard(){
  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-7xl mx-auto px-4 py-6 pb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard title="Patients Today" value="128" change="+4%" />
          <KpiCard title="Pending Tasks" value="32" change="-3%" />
          <KpiCard title="Completed" value="56" change="+10%" />
          <KpiCard title="Inventory Alerts" value="7" change="+1" />
        </div>

        <div className="mt-6">
          <SmartFilters />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <AnalyticsWidget title="Daily Patients" type="line" />
          <AnalyticsWidget title="Task Completion Rate" type="bar" />
          <AnalyticsWidget title="Inventory Usage" type="line" />
          <AnalyticsWidget title="Billing Overview" type="bar" />
        </div>

        <div className="mt-6">
          <ActionTable />
        </div>
      </main>

      <QuickActionsBar />
    </div>
  )
}
