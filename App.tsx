import React, { useState } from 'react';
import LandingPage from './components/landing/LandingPage';
import StudentDashboard from './components/student/StudentDashboard';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import OwnerDashboard from './components/owner/OwnerDashboard';
import { AppView, Student } from './types';
import ErrorBoundary from './components/common/ErrorBoundary';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [isStudentEnrolled, setIsStudentEnrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState<Student | null>(null);

  const handleNavigate = (view: AppView, isEnrolled: boolean = false) => {
    if (view === AppView.STUDENT_DASHBOARD) {
      setIsStudentEnrolled(isEnrolled);
      // If navigating to the enrolled dashboard, clear any free-plan user
      if (isEnrolled) {
        setCurrentUser(null);
      }
    }
    setCurrentView(view);
  };

  const handleSignup = (userData: Omit<Student, 'id' | 'courses' | 'progress' | 'marks' | 'insights' | 'assignments' | 'atRisk' | 'messages' | 'attendance' | 'fees'>) => {
    const newUser: Student = {
      id: `student-${Date.now()}`,
      ...userData,
      courses: [],
      progress: 0,
      marks: 0,
      insights: [],
      assignments: [],
      atRisk: false,
      messages: [],
      attendance: { present: 0, total: 0 },
      fees: { total: 0, paid: 0, status: 'Paid' },
    };
    setCurrentUser(newUser);
    handleNavigate(AppView.STUDENT_DASHBOARD, false);
  };

  const renderView = () => {
    switch (currentView) {
      case AppView.STUDENT_DASHBOARD:
        return <StudentDashboard navigateTo={handleNavigate} isEnrolled={isStudentEnrolled} currentUser={currentUser} />;
      case AppView.TEACHER_DASHBOARD:
        return <TeacherDashboard navigateTo={handleNavigate} isReadOnly={false} />;
      case AppView.OWNER_DASHBOARD:
        return <OwnerDashboard navigateTo={handleNavigate} />;
      case AppView.LANDING:
      default:
        return <LandingPage navigateTo={handleNavigate} onSignup={handleSignup} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      <ErrorBoundary>
        {renderView()}
      </ErrorBoundary>
    </div>
  );
};

export default App;
