
import { useEffect, useState } from 'react';
import api from '../services/api';

function CarManagement() {
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [cars, setCars] = useState([]);

  const [stateId, setStateId] = useState('');
  const [cityId, setCityId] = useState('');

  const [form, setForm] = useState({
    brand: '',
    model: '',
    pricePerDay: '',
    fuelType: '',
    transmission: '',
    seatingCapacity: ''
  });

  const [message, setMessage] = useState('');

  // Load states
  useEffect(() => {
    let ignore = false;

    const loadStates = async () => {
      try {
        const response = await api.get('/api/states');

        if (!ignore) {
          setStates(response.data);
        }
      } catch {
        if (!ignore) {
          setMessage('Unable to load states');
        }
      }
    };

    loadStates();

    return () => {
      ignore = true;
    };
  }, []);

  // Load cities when state changes
  useEffect(() => {
    let ignore = false;

    const loadCities = async () => {
      setCityId('');
      setCities([]);
      setCars([]);

      if (!stateId) return;

      try {
        const response = await api.get('/api/cities', {
          params: { stateId }
        });

        if (!ignore) {
          setCities(response.data);
        }
      } catch {
        if (!ignore) {
          setMessage('Unable to load cities');
        }
      }
    };

    loadCities();

    return () => {
      ignore = true;
    };
  }, [stateId]);

  // Load cars when city changes
  useEffect(() => {
    let ignore = false;

    const loadCars = async () => {
      if (!cityId) {
        setCars([]);
        return;
      }

      try {
        const response = await api.get('/api/cars', {
          params: { cityId }
        });

        if (!ignore) {
          setCars(response.data);
        }
      } catch {
        if (!ignore) {
          setMessage('Unable to load cars');
        }
      }
    };

    loadCars();

    return () => {
      ignore = true;
    };
  }, [cityId]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add car
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      await api.post('/api/cars', {
        ...form,
        pricePerDay: Number(form.pricePerDay),
        seatingCapacity: Number(form.seatingCapacity),
        cityId: Number(cityId)
      });

      setMessage('Car added successfully!');

      setForm({
        brand: '',
        model: '',
        pricePerDay: '',
        fuelType: '',
        transmission: '',
        seatingCapacity: ''
      });

      const response = await api.get('/api/cars', {
        params: { cityId }
      });

      setCars(response.data);

    } catch (error) {
      setMessage('Unable to add car. Check the details.');
    }
  };

  // Delete car
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/cars/${id}`);

      setMessage('Car deleted successfully!');

      const response = await api.get('/api/cars', {
        params: { cityId }
      });

      setCars(response.data);

    } catch {
      setMessage('Unable to delete car');
    }
  };

  return (
    <div className="dashboard">
      <h1>Car Management</h1>

      <h2>Select Location</h2>

      <select
        value={stateId}
        onChange={(e) => setStateId(e.target.value)}
      >
        <option value="">Select State</option>
        {states.map((state) => (
          <option key={state.id} value={state.id}>
            {state.name}
          </option>
        ))}
      </select>

      <select
        value={cityId}
        onChange={(e) => setCityId(e.target.value)}
        disabled={!stateId}
      >
        <option value="">Select City</option>
        {cities.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}
          </option>
        ))}
      </select>

      <h2>Add New Car</h2>

      <form onSubmit={handleSubmit}>
        <input name="brand" placeholder="Brand" value={form.brand}
          onChange={handleChange} required />

        <input name="model" placeholder="Model" value={form.model}
          onChange={handleChange} required />

        <input name="pricePerDay" type="number" placeholder="Price per day"
          value={form.pricePerDay} onChange={handleChange} required />

        <input name="fuelType" placeholder="Fuel Type" value={form.fuelType}
          onChange={handleChange} />

        <input name="transmission" placeholder="Transmission"
          value={form.transmission} onChange={handleChange} />

        <input name="seatingCapacity" type="number"
          placeholder="Seating Capacity" value={form.seatingCapacity}
          onChange={handleChange} required />

        <button type="submit" disabled={!cityId}>
          Add Car
        </button>
      </form>

      {message && <p>{message}</p>}

      <h2>Available Cars</h2>

      {cars.map((car) => (
        <div key={car.id}>
          <p>
            {car.brand} {car.model} - ₹{car.pricePerDay}/day
          </p>

          <button onClick={() => handleDelete(car.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default CarManagement;
