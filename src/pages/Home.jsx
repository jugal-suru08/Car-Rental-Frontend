
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="hero">
      <h1>Find Your Perfect Ride</h1>

      <p>
        Explore our collection of cars and enjoy a comfortable journey.
      </p>

      <Link to="/login" className="btn">
        Get Started
      </Link>
    </div>
  );
}

export default Home;
