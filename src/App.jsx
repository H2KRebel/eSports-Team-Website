import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Team from './pages/Team'
import Schedule from './pages/Schedule'
import News from './pages/News'
import Achievements from './pages/Achievements'
import Gallery from './pages/Gallery'
import Store from './pages/Store'
import Checkout from './pages/Checkout'
import './App.css'

const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true
}

function App() {
  return (
    <Router future={routerFuture}>
      <div className="App">
        <Navbar />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/team" element={<Team />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/news" element={<News />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/store" element={<Store />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
