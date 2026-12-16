import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Matches from '../pages/Matches'
import Tournaments from '../pages/Tournaments'
import Teams from '../pages/Teams'
import Players from '../pages/Players'
import Login from '../pages/Login'
import Register from '../pages/Register'
import LiveScoring from '../pages/LiveScoring'

export default function AppRoutes() {
  return <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/matches" element={<Matches />} />
      <Route path="/tournaments" element={<Tournaments />} />
      <Route path="/teams" element={<Teams />} />
      <Route path="/players" element={<Players />} />
    </Route>
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/score" element={<LiveScoring />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
}
