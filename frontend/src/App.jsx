import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import QueueDetail from './pages/QueueDetail';
import Analytics from './pages/Analytics';

function App() {
  const { username } = useAuth();

  return (
    <div>
      {username && <Navbar />}

      <Routes>
        <Route path="/login" element={username ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={username ? <Navigate to="/" /> : <Register />} />

        <Route path="/" element={username ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/queues/:id" element={username ? <QueueDetail /> : <Navigate to="/login" />} />
        <Route path="/queues/:id/analytics" element={username ? <Analytics /> : <Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

export default App;