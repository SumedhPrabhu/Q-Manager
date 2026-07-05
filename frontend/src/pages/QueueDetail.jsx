import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

function QueueDetail() {
  const { id } = useParams();
  const token = localStorage.getItem('token');

  const [queue, setQueue] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [serving, setServing] = useState([]);
  const [personName, setPersonName] = useState('');

  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  const loadQueue = async () => {
    const res = await api.get(`/queues/${id}`, authHeader);
    setQueue(res.data.queue);
    setTokens(res.data.tokens);
    setServing(res.data.serving);
  };

  useEffect(() => {
    loadQueue();
  }, []);

  const handleAddToken = async (e) => {
    e.preventDefault();
    await api.post(`/queues/${id}/tokens`, { personName: personName }, authHeader);
    setPersonName('');
    loadQueue();
  };

  const handleMove = async (tokenId, direction) => {
    await api.patch(`/tokens/${tokenId}/move`, { direction: direction }, authHeader);
    loadQueue();
  };

  const handleAssign = async (tokenId) => {
    const meetLink = prompt('Enter the meeting link for this candidate:');
    if (!meetLink) return;

    await api.patch(`/tokens/${tokenId}/assign`, { meetLink: meetLink }, authHeader);
    loadQueue();
  };

  const handleComplete = async (tokenId) => {
    await api.patch(`/tokens/${tokenId}/complete`, {}, authHeader);
    loadQueue();
  };

  const handleCancel = async (tokenId) => {
    await api.patch(`/tokens/${tokenId}/cancel`, {}, authHeader);
    loadQueue();
  };

  if (!queue) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto' }}>
      <h2>{queue.name}</h2>

      <form onSubmit={handleAddToken}>
        <input
          placeholder="Enter Candidate name"
          value={personName}
          onChange={(e) => setPersonName(e.target.value)}
        />
        <button type="submit">Add to Queue</button>
      </form>

      <h3>Waiting</h3>
      <ul>
        {tokens.map((t, index) => (
          <li key={t._id}>
            #{t.tokenNumber} - {t.personName}

            <button onClick={() => handleMove(t._id, 'up')} disabled={index === 0}>
              ▲
            </button>
            <button onClick={() => handleMove(t._id, 'down')} disabled={index === tokens.length - 1}>
              ▼
            </button>

            {index === 0 && <button onClick={() => handleAssign(t._id)}>Assign for Service</button>}

            <button onClick={() => handleCancel(t._id)}>Cancel</button>
          </li>
        ))}
      </ul>

      <h3>Currently Serving</h3>
      <ul>
        {serving.map((t) => (
          <li key={t._id}>
            #{t.tokenNumber} - {t.personName}
            {' '}
            <a href={t.meetLink} target="_blank" rel="noreferrer">Meet Link</a>

            <button onClick={() => handleComplete(t._id)}>Mark Completed</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QueueDetail;