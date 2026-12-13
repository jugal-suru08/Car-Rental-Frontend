
import { useEffect, useState } from 'react';
import api from '../services/api';

function StateManagement() {
  const [states, setStates] = useState([]);
  const [stateName, setStateName] = useState('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await api.post('/api/states', {
        name: stateName
      });

      setStateName('');
      setMessage('State added successfully!');

      const response = await api.get('/api/states');
      setStates(response.data);

    } catch (error) {
      setMessage('Unable to add state');
    }
  };

  return (
    <div className="dashboard">
      <h1>State Management</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter state name"
          value={stateName}
          onChange={(e) => setStateName(e.target.value)}
          required
        />

        <button type="submit">Add State</button>
      </form>

      {message && <p>{message}</p>}

      <h2>Available States</h2>

      {states.map((state) => (
        <p key={state.id}>
          {state.id} - {state.name}
        </p>
      ))}
    </div>
  );
}

export default StateManagement;
