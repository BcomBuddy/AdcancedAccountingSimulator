import React, { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle, Circle, ChevronDown, Home as HomeIcon } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  unit: string;
  icon: React.ReactNode;
  topics: string[];
}

interface SidebarProps {
  modules: Module[];
  activeModule: string;
  setActiveModule: (moduleId: string) => void;
  progress: Record<string, number>;
  defaultExpandedUnit?: string;
  onHomeClick: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  modules, 
  activeModule, 
  setActiveModule, 
  progress, 
  defaultExpandedUnit,
  onHomeClick
}) => {
  const [expandedUnits, setExpandedUnits] = useState<string[]>([]);

  // Auto-expand the default unit when component mounts
  useEffect(() => {
    if (defaultExpandedUnit && !expandedUnits.includes(defaultExpandedUnit)) {
      setExpandedUnits([defaultExpandedUnit]);
    }
  }, [defaultExpandedUnit]);

  // Group modules by unit
  const groupedModules = modules.reduce((acc, module) => {
    if (!acc[module.unit]) {
      acc[module.unit] = [];
    }
    acc[module.unit].push(module);
    return acc;
  }, {} as Record<string, Module[]>);

  const toggleUnit = (unit: string) => {
    setExpandedUnits(prev => 
      prev.includes(unit) 
        ? prev.filter(u => u !== unit)
        : [...prev, unit]
    );
  };

  const isUnitExpanded = (unit: string) => expandedUnits.includes(unit);

  return (
    <aside className="w-80 bg-white shadow-lg border-r border-gray-200 h-screen overflow-y-auto fixed left-0 top-0 z-50">
      <div className="p-6">
        {/* Title and Subtitle */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800 mb-2">Advanced Accounting Simulator</h1>
          <p className="text-sm text-gray-600">B.Com 2nd Year – 3rd Semester</p>
        </div>
        
        <h2 className="text-lg font-semibold text-gray-800 mb-6">Course Modules</h2>
        
        {/* Home Option */}
        <div className="mb-6">
          <button
            onClick={onHomeClick}
            className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
              activeModule === 'home'
                ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg transform scale-[1.02]'
                : 'bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-gray-700 hover:shadow-md'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                activeModule === 'home' ? 'bg-white/20' : 'bg-white'
              }`}>
                <HomeIcon className={`w-5 h-5 ${
                  activeModule === 'home' ? 'text-white' : 'text-indigo-600'
                }`} />
              </div>
              <div>
                <p className="font-medium text-sm">Home</p>
                <p className="text-xs opacity-80">Welcome & Overview</p>
              </div>
            </div>
          </button>
        </div>

        <div className="space-y-2">
          {Object.entries(groupedModules).map(([unit, unitModules]) => (
            <div key={unit} className="group">
              {/* Unit Header - Clickable to expand/collapse */}
              <button
                onClick={() => toggleUnit(unit)}
                className="w-full text-left p-4 rounded-xl transition-all duration-200 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-white p-2 rounded-lg">
                      <ChevronDown 
                        className={`w-5 h-5 text-blue-600 transition-transform duration-200 ${
                          isUnitExpanded(unit) ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-800">{unit}</p>
                      <p className="text-xs text-gray-600">{unitModules.length} topic{unitModules.length !== 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  
                  {/* Unit-level progress indicator */}
                  <div className="flex items-center space-x-2">
                    {(() => {
                      const unitProgress = unitModules
                        .map(m => progress[m.id])
                        .filter(p => p !== undefined);
                      const avgProgress = unitProgress.length > 0 
                        ? Math.round(unitProgress.reduce((a, b) => a + b, 0) / unitProgress.length)
                        : 0;
                      
                      return unitProgress.length > 0 ? (
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span className="text-xs text-green-600 font-medium">{avgProgress}%</span>
                        </div>
                      ) : (
                        <Circle className="w-4 h-4 opacity-50" />
                      );
                    })()}
                  </div>
                </div>
              </button>

              {/* Topics under the unit - shown when expanded */}
              {isUnitExpanded(unit) && (
                <div className="ml-4 mt-2 space-y-1">
                  {unitModules.map((module) => (
                    <div key={module.id} className="group">
                      <button
                        onClick={() => setActiveModule(module.id)}
                        className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                          activeModule === module.id
                            ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg transform scale-[1.02]'
                            : 'bg-white hover:bg-gray-50 text-gray-700 hover:shadow-sm border border-gray-100'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            activeModule === module.id ? 'bg-white/20' : 'bg-gray-50'
                          }`}>
                            {React.cloneElement(module.icon as React.ReactElement, {
                              className: `w-4 h-4 ${
                                activeModule === module.id ? 'text-white' : 'text-blue-600'
                              }`
                            })}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-sm">{module.title}</p>
                              </div>
                              
                              <div className="flex items-center space-x-2">
                                {progress[module.id] ? (
                                  <CheckCircle className="w-4 h-4 text-green-400" />
                                ) : (
                                  <Circle className="w-4 h-4 opacity-50" />
                                )}
                                <ChevronRight className="w-3 h-3 opacity-50" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </button>

                      {/* Individual topic progress indicator */}
                      {progress[module.id] && (
                        <div className="mt-1 ml-8">
                          <div className="flex items-center space-x-2 text-xs text-green-600">
                            <div className="w-12 h-1 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-green-500 transition-all duration-500"
                                style={{ width: `${progress[module.id]}%` }}
                              />
                            </div>
                            <span className="font-medium">{progress[module.id]}%</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;