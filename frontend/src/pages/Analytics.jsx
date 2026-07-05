import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import api from '../api/axios';

const STATUS_COLORS = ['#facc15','#22c55e', '#ef4444']; // waiting, completed, cancelled

function Analytics() {
  const { id } = useParams();
  const token = localStorage.getItem('token');
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      const res = await api.get(`/analytics/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    };
    loadStats();
  }, []);

  if (!stats) return <p>Loading...</p>;

  const avgTimeData = [
    { name: 'Avg Wait', minutes: stats.avgWaitMinutes },
    { name: 'Avg Service', minutes: stats.avgServiceMinutes },
  ];

  const statusData = [
    { name: 'Waiting', value: stats.waitingCount },
    { name: 'Completed', value: stats.completedCount },
    { name: 'Cancelled', value: stats.cancelledCount },
  ];

  return (
    <div className="page">
      <h2>Queue Performance Dashboard</h2>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{stats.totalCount}</div>
          <div className="stat-label">Total Candidates</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.waitingCount}</div>
          <div className="stat-label">Waiting</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.servingCount}</div>
          <div className="stat-label">In Service</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.cancelledCount}</div>
          <div className="stat-label">Cancelled</div>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Avg Wait Time vs Avg Service Time</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={avgTimeData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="minutes" fill="#a894cb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Status Breakdown</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={80} label>
                {statusData.map((entry, index) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Daily Queue Trend</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={stats.dailyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#7c3aed" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Today's Interview Durations</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.todayCompleted} layout="vertical">
              <XAxis type="number" />
              <YAxis type="category" dataKey="personName" width={100} />
              <Tooltip />
              <Bar dataKey="durationMinutes" fill="#93f4b7" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;