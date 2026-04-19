import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageViewTracker from './components/PageViewTracker'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Team from './pages/Team'
import Schedule from './pages/Schedule'
import News from './pages/News'
import Achievements from './pages/Achievements'
import Gallery from './pages/Gallery'
import Store from './pages/Store'
import Checkout from './pages/Checkout'
import Sponsors from './pages/Sponsors'
import AdminLayout from './pages/admin/AdminLayout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPlayers from './pages/admin/AdminPlayers'
import AdminMatches from './pages/admin/AdminMatches'
import AdminNews from './pages/admin/AdminNews'
import AdminMedia from './pages/admin/AdminMedia'
import AdminUsers from './pages/admin/AdminUsers'
import './App.css'

const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
}

function MainSite() {
  return (
    <>
      <Navbar />
      <PageViewTracker />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/team" element={<Team />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/news" element={<News />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/store" element={<Store />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router future={routerFuture}>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/admin/login" element={<Navigate to="/login" replace />} />
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="players" element={<AdminPlayers />} />
                <Route path="matches" element={<AdminMatches />} />
                <Route path="news" element={<AdminNews />} />
                <Route path="media" element={<AdminMedia />} />
                <Route path="users" element={<AdminUsers />} />
              </Route>
            </Route>
            <Route path="/*" element={<MainSite />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
