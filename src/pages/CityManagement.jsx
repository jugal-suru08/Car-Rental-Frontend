
import { useEffect, useState } from 'react';
import api from '../services/api';

function CityManagement() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [stateId, setStateId] = useState('');
  const [cityName, setCityName] = useState('');
  const [message, setMessage] = useState('');

  
  useEffect(() => {
    let ignore = false;

    const loadStates = async () => {
      try {
        const response = await api.get('/api/states');

        if (!ignore) {
          setStates(response.data);
        }
      } catch (error) {
        if (!ignore) {
          setMessage('Unable to fetch states');
        }
      }
    };

    loadStates();

    return () => {
      ignore = true;
    };
  }, []);

  
  useEffect(() => {
    let ignore = false;

    const loadCities = async () => {
      if (!stateId) {
        setCities([]);
        return;
      }

      try {
        const response = await api.get('/api/cities', {
          params: { stateId }
        });

        if (!ignore) {
          setCities(response.data);
        }
      } catch (error) {
        if (!ignore) {
          setMessage('Unable to fetch cities');
        }
      }
    };

    loadCities();

    return () => {
      ignore = true;
    };
  }, [stateId]);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await api.post('/api/cities', {
        name: cityName,
        stateId: Number(stateId)
      });

      setCityName('');
      setMessage('City added successfully!');

      const response = await api.get('/api/cities', {
        params: { stateId }
      });

      setCities(response.data);

    } catch (error) {
      setMessage('Unable to add city');
    }
  };

  return (
    <div className="dashboard">
      <h1>City Management</h1>

      <form onSubmit={handleSubmit}>
        <select
          value={stateId}
          onChange={(e) => setStateId(e.target.value)}
          required
        >
          <option value="">Select State</option>

          {states.map((state) => (
            <option key={state.id} value={state.id}>
              {state.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Enter city name"
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}
          required
        />

        <button type="submit" disabled={!stateId}>
          Add City
        </button>
      </form>

      {message && <p>{message}</p>}

      <h2>Available Cities</h2>

      {cities.map((city) => (
        <p key={city.id}>
          {city.id} - {city.name}
        </p>
      ))}
    </div>
  );
}

export default CityManagement;
