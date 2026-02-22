import { DashboardBarChart } from "../features/dashboard/components/DashboardBarChart"
import { useGetDashboardQuery } from "../features/dashboard/dashboardApi"

export default function DashboardPage() {
  const { data, isLoading, error } = useGetDashboardQuery()

  if (isLoading) return <p>Loading dashboard...</p>
  if (error || !data) return <p>Failed to load dashboard</p>

  return (
    <div style={{ padding: 24 }}>
      <h2>Dashboard</h2>

      {/* Stats */}
      <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
        <Stat label="Total Users" value={data.totalUsers} />
        <Stat label="Active Users" value={data.activeUsers} />
        <Stat label="Revenue" value={`LKR ${data.revenue.toLocaleString()}`} />
      </div>

      {/* Chart */}
      <DashboardBarChart data={data.chartData} />
    </div>
  )
}

const Stat = ({ label, value }: { label: string; value: any }) => (
  <div style={{ padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
    <p>{label}</p>
    <strong>{value}</strong>
  </div>
)