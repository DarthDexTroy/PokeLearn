import { NavLink } from 'react-router-dom';
import { Home, Compass, Target, BookOpen, MessageSquare, Settings, HelpCircle, Triangle } from 'lucide-react';

export default function Sidebar() {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <div className="logo-mark">
          <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        </div>
        <div className="logo-text">Dallas<span>AI</span></div>
      </div>

      <div className="nav-learner">
        <div className="avatar">I</div>
        <div>
          <div className="nav-learner-name">Isha Mehta</div>
          <div className="nav-learner-track">ML Track · Day 42</div>
        </div>
      </div>

      <div className="nav-section-label">Learn</div>
      
      <NavLink to="/dashboard" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">⌂</span> Dashboard
      </NavLink>
      
      <NavLink to="/roadmap" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">◎</span> My Roadmap
        <span className="nav-badge">7</span>
      </NavLink>

      <NavLink to="/practice" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">✦</span> Practice
      </NavLink>

      <NavLink to="/resources" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">▤</span> Resources
      </NavLink>

      <div className="nav-section-label">Support</div>
      <NavLink to="/tutor" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">◈</span> AI Tutor
      </NavLink>

      <div className="nav-bottom">
        <div className="nav-bottom-item">⚙ Settings</div>
        <div className="nav-bottom-item">? Help</div>
      </div>
    </nav>
  );
}
