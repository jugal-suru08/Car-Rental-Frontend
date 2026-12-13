
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';

import StateManagement from './pages/StateManagement';
import CityManagement from './pages/CityManagement';
import CarManagement from './pages/CarManagement';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          <Route path="/user" element={<UserDashboard />} />

          <Route path="/admin" element={<AdminDashboard />} />

          <Route path="/admin/states" element={<StateManagement />} />
          <Route path="/admin/cities" element={<CityManagement />} />
          <Route path="/admin/cars" element={<CarManagement />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
