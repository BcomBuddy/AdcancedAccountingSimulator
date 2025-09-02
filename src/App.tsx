import React, { useState } from 'react';
import { Calculator } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ModuleContent from './components/ModuleContent';
import Home from './components/Home';
import { modules } from './data/modules';

function App() {
  const [activeModule, setActiveModule] = useState('home');
  const [progress, setProgress] = useState<Record<string, number>>({});

  const updateProgress = (moduleId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      [moduleId]: score
    }));
  };

  // Auto-expand the unit of the currently active module
  const getActiveModuleUnit = (moduleId: string) => {
    if (moduleId === 'home') return undefined;
    const module = modules.find(m => m.id === moduleId);
    return module?.unit;
  };

  const handleHomeClick = () => {
    setActiveModule('home');
  };

  const handleStartLearning = () => {
    setActiveModule('partnership-capital');
  };

  const renderMainContent = () => {
    if (activeModule === 'home') {
      return <Home onStartLearning={handleStartLearning} />;
    }

    const module = modules.find(m => m.id === activeModule);
    if (module) {
      return (
        <ModuleContent 
          module={module}
          onProgressUpdate={updateProgress}
        />
      );
    }

    return <Home onStartLearning={handleStartLearning} />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 ml-80">
        <div className="px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-lg">
              <Calculator className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <Sidebar 
          modules={modules}
          activeModule={activeModule}
          setActiveModule={setActiveModule}
          progress={progress}
          defaultExpandedUnit={getActiveModuleUnit(activeModule)}
          onHomeClick={handleHomeClick}
        />

        {/* Main Content */}
        <main className="flex-1 p-6 ml-80">
          <div className="max-w-7xl mx-auto">
            {renderMainContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;