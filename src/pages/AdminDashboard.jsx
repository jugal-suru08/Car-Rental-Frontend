
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function AdminDashboard() {
  const { auth } = useAuth();

  return (
    <div className="dashboard">
      <h1>Welcome, {auth?.username}!</h1>

      <p>You are logged in as an ADMIN.</p>

      <h2>Admin Dashboard</h2>

      <p>Select a module to manage the system.</p>

      <div className="management-links">
        <Link to="/admin/states">State Management</Link>

        <Link to="/admin/cities">City Management</Link>

        <Link to="/admin/cars">Car Management</Link>
      </div>
    </div>
  );
}

export default AdminDashboard;
