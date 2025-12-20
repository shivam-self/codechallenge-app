// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { 
  Dashboard, 
  Problems, 
  Solve, 
  Challenge, 
  ProblemHistory, 
  Calendar, 
  Community, 
  CodeHistory, 
  FullLeaderboard 
} from './pages';
import { useUserStats } from './hooks/useUserStats';
import './index.css';

const App = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  
  // We can keep useUserStats here to persist stats across pages if needed, 
  // or move it to a Context if it needs to be shared more broadly without prop drilling.
  // For now, passing it down is fine, but we will likely transition to Context later.
  const { userStats, updateStats } = useUserStats();

  // Common props passed to pages
  const pageProps = {
    userStats,
    showNotifications,
    setShowNotifications,
  };

  return (
    <div>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard {...pageProps} />} />
        <Route path="/problems" element={<Problems {...pageProps} />} />
        {/* Dynamic route for solving problems */}
        <Route path="/solve/:id" element={<Solve {...pageProps} />} />
        <Route path="/challenge" element={<Challenge {...pageProps} />} />
        <Route path="/problem-history" element={<ProblemHistory {...pageProps} />} />
        <Route path="/calendar" element={<Calendar {...pageProps} />} />
        <Route path="/community" element={<Community {...pageProps} />} />
        <Route path="/code-history" element={<CodeHistory {...pageProps} />} />
        <Route path="/leaderboard" element={<FullLeaderboard {...pageProps} />} />
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </div>
  );
};

export default App;