// src/pages/Solve/Solve.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { NavigationHeader } from '../../components/common/NavigationHeader';
import { ProblemDescription } from './components/ProblemDescription';
import { CodeEditor } from './components/CodeEditor';
import { problems } from '../../data/problems';

export const Solve = ({
  showNotifications,
  setShowNotifications,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  
  // Find the problem based on ID from URL
  const selectedProblem = problems.find(p => p.id === parseInt(id));

  // Redirect if problem not found
  useEffect(() => {
    if (!selectedProblem) {
      navigate('/problems');
    }
  }, [selectedProblem, navigate]);

  if (!selectedProblem) return null; // Or a loading spinner

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
      <NavigationHeader 
        title={selectedProblem?.title || 'Problem'} 
        showBackButton 
        backAction={() => navigate('/problems')}
        showNotifications={showNotifications}
        setShowNotifications={setShowNotifications}
      />

      {/* Main Content */}
      <div className="flex-1 flex">
        <ProblemDescription problem={selectedProblem} />
        <CodeEditor code={code} setCode={setCode} />
      </div>
    </div>
  );
};