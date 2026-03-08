import { useLocation, useNavigate } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/roadmap': 'My Roadmap',
  '/practice': 'Practice',
  '/resources': 'Resources',
  '/tutor': 'AI Tutor'
};

export default function Topbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] || 'Dallas AI';

  return (
    <div className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
      </div>
      <div className="topbar-right">
        <div className="topbar-streak">🔥 14-day streak</div>
        <button className="topbar-btn" onClick={() => navigate('/practice')}>Start today's session →</button>
      </div>
    </div>
  );
}
