import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
import Dashboard from "./pages/Dashboard"
import TripDetail from "./pages/TripDetail"
import MyTrips from "./pages/MyTrips"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/trip/:tripId" element={<TripDetail />} />
      <Route path="/my-trips" element={<MyTrips />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
