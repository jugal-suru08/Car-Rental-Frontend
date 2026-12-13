
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { auth, logout, isAuthenticated } = useAuth();

  return (
    <nav className="navbar">
      <h2>Car Rental</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {isAuthenticated ? (
          <>
            {auth.role === 'ADMIN' ? (
              <Link to="/admin">Dashboard</Link>
            ) : (
              <Link to="/user">Dashboard</Link>
            )}

            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
