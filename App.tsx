
import React, { useState } from 'react';
import DashboardOrganization from './DashboardOrganization';
import DashboardStudent from './DashboardStudent';
import { UserRole } from './types';

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.ORGANIZATION);

  const toggleRole = () => {
    setRole(prev => prev === UserRole.ORGANIZATION ? UserRole.STUDENT : UserRole.ORGANIZATION);
  };

  return (
    <div className="antialiased text-slate-900">
      {role === UserRole.ORGANIZATION ? (
        <DashboardOrganization onSwitchRole={toggleRole} />
      ) : (
        <DashboardStudent onSwitchRole={toggleRole} />
      )}
      
      {/* Global Floating Actions (Demo purposes) */}
      <div className="fixed bottom-6 right-6 z-50">
        <button 
          onClick={toggleRole}
          className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all font-bold text-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span>Switch View: {role === UserRole.ORGANIZATION ? 'Student' : 'Organization'}</span>
        </button>
      </div>
    </div>
  );
};

export default App;
