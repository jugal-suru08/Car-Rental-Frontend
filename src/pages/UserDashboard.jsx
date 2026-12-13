
import { useEffect, useState } from 'react';
import api from '../services/api';

function UserDashboard() {
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState('');
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [cars, setCars] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadStates = async () => {
      try {
        const response = await api.get('/api/user/states');
        setStates(response.data);
      } catch (error) {
        setMessage('Unable to load states');
      }
    };

    loadStates();
  }, []);

  const handleStateChange = async (e) => {
    const stateId = e.target.value;

    setSelectedState(stateId);
    setSelectedCity('');
    setCities([]);
    setCars([]);
    setMessage('');

    if (!stateId) return;

    try {
      const response = await api.get(
        `/api/user/states/${stateId}/cities`
      );
      setCities(response.data);
    } catch (error) {
      setMessage('Unable to load cities');
    }
  };

  const handleCityChange = async (e) => {
    const cityId = e.target.value;

    setSelectedCity(cityId);
    setCars([]);
    setMessage('');

    if (!cityId) return;

    try {
      const response = await api.get(
        `/api/user/cities/${cityId}/cars`
      );
      setCars(response.data);
    } catch (error) {
      setMessage('Unable to load cars');
    }
  };

  return (
    <div className="dashboard">
      <h1>Explore Available Cars</h1>

      <label>Select State</label>
      <select value={selectedState} onChange={handleStateChange}>
        <option value="">Choose a state</option>
        {states.map((state) => (
          <option key={state.id} value={state.id}>
            {state.name}
          </option>
        ))}
      </select>

      <br /><br />

      <label>Select City</label>
      <select
        value={selectedCity}
        onChange={handleCityChange}
        disabled={!selectedState}
      >
        <option value="">Choose a city</option>
        {cities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>

      <br /><br />

      <h2>Available Cars</h2>

      {cars.map((car) => (
        <div key={car.id}>
          <h3>{car.brand} {car.model}</h3>
          <p>Price per day: ₹{car.pricePerDay}</p>
          <p>Fuel: {car.fuelType}</p>
          <p>Transmission: {car.transmission}</p>
          <p>Seats: {car.seatingCapacity}</p>
        </div>
      ))}

      {message && <p className="error">{message}</p>}
      {selectedCity && cars.length === 0 && !message && (
        <p>No cars available in this city.</p>
      )}
    </div>
  );
}

export default UserDashboard;
