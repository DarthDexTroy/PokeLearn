import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import Roadmap from './pages/Roadmap';
import Practice from './pages/Practice';
import Resources from './pages/Resources';
import Tutor from './pages/Tutor';
// import './App.css'; // Removed default App.css

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="practice" element={<Practice />} />
          <Route path="resources" element={<Resources />} />
          <Route path="tutor" element={<Tutor />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
