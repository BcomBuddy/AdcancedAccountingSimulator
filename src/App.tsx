import { useState, useEffect } from 'react';
import { Calculator } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ModuleContent from './components/ModuleContent';
import Home from './components/Home';
import Login from './components/Login';
import { modules } from './data/modules';
import { auth } from './firebase/config';
import { onAuthStateChanged, User } from 'firebase/auth';
import { AuthService as FirebaseAuthService } from './firebase/authService';
import { useAuth } from './hooks/useAuth';

function App() {
  const { user: ssoUser, loading: ssoLoading, isAuthenticated: ssoAuthenticated, logout: ssoLogout } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [activeModule, setActiveModule] = useState('home');
  const [progress, setProgress] = useState<Record<string, number>>({});

  // Listen for authentication state changes (Firebase fallback)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoggedIn(!!user);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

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

  const handleLogin = (user: User) => {
    setUser(user);
    setIsLoggedIn(true);
  };

  const handleLogout = async () => {
    try {
      // Use SSO logout if SSO user is authenticated
      if (ssoAuthenticated) {
        ssoLogout();
        return;
      }
      
      // Fallback to Firebase logout
      await FirebaseAuthService.signOut();
      setUser(null);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, clear local state
      setUser(null);
      setIsLoggedIn(false);
    }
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

  // Show loading spinner while checking authentication
  if (ssoLoading || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-2xl w-20 h-20 mx-auto mb-6 flex items-center justify-center shadow-lg">
            <Calculator className="w-10 h-10 text-white" />
          </div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated via SSO or Firebase
  if (!ssoAuthenticated && !isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 ml-80">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-lg">
                <Calculator className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Welcome, {ssoUser?.name || user?.displayName || user?.email || 'User'}
              </span>
              <button
                onClick={handleLogout}
                className="text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Logout
              </button>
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