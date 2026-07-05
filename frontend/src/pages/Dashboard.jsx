import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

function Dashboard() {
  const [queues, setQueues] = useState([]);
  const [name, setName] = useState('');
  const token = localStorage.getItem('token');

  const loadQueues = async () => {
    const res = await api.get('/queues', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setQueues(res.data);
  };

  useEffect(() => {
    loadQueues();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post(
      '/queues',
      { name: name },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setName('');
    loadQueues();
  };

  return (
    <div className="page-centered">
      <h2>Queue Center</h2>

      <form className="inline-form" onSubmit={handleCreate}>
        <input
          placeholder="Enter new queue name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Create Queue</button>
      </form>

      {queues.length === 0 ? (
        <div className="empty-state">No queues yet. Create your first one above.</div>
      ) : (
        <div className="queue-grid" style={{ textAlign: 'left' }}>
          {queues.map((q) => (
            <div className="queue-card" key={q._id}>
              <h3>{q.name}</h3>
              <Link to={`/queues/${q._id}`}>Manage</Link>
              {' | '}
              <Link to={`/queues/${q._id}/analytics`}>Analytics</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;