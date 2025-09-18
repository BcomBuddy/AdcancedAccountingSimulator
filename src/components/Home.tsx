import React, { useState } from 'react';
import { BookOpen, Users, Building2, TrendingUp, Calculator, ArrowRight } from 'lucide-react';

interface HomeProps {
  onStartLearning: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartLearning }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const videoUrls = {
    english: 'https://www.youtube.com/embed/M4rqYdQ5emM?rel=0&modestbranding=1',
    hindi: 'https://www.youtube.com/embed/SWr6w6loIHo?rel=0&modestbranding=1',
    telugu: 'https://www.youtube.com/embed/PDHAGjM1ijo?rel=0&modestbranding=1'
  };

  const units = [
    {
      id: 'unit-1',
      title: 'Unit I - Partnership Accounts I',
      description: 'Partnership formation, capital accounts, admission, retirement, and dissolution',
      icon: <Users className="w-8 h-8 text-blue-600" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100'
    },
    {
      id: 'unit-2',
      title: 'Unit II - Partnership Accounts II',
      description: 'Advanced partnership scenarios, insolvency, and complex settlements',
      icon: <Users className="w-8 h-8 text-green-600" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100'
    },
    {
      id: 'unit-3',
      title: 'Unit III - Corporate Finance',
      description: 'Shares, debentures, and corporate financial instruments',
      icon: <Building2 className="w-8 h-8 text-purple-600" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'from-purple-50 to-purple-100'
    },
    {
      id: 'unit-4',
      title: 'Unit IV - Company Accounts',
      description: 'Company final accounts and financial statements',
      icon: <BookOpen className="w-8 h-8 text-orange-600" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100'
    },
    {
      id: 'unit-5',
      title: 'Unit V - Valuation',
      description: 'Goodwill, shares, and business valuation methods',
      icon: <TrendingUp className="w-8 h-8 text-red-600" />,
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/20 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <Calculator className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Advanced Accounting Simulator
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-100">
            B.Com Interactive Learning Platform
          </h2>
          <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
            Master advanced accounting concepts through interactive theory and practical calculators. 
            Learn complex topics with hands-on practice and real-world examples.
          </p>
          
          {/* Video Section */}
          <div className="mt-8 text-center">
            <h3 className="text-xl font-semibold text-blue-100 mb-4">🎥 Learn about this simulator</h3>
            
            {/* Language Selection Dropdown */}
            <div className="max-w-md mx-auto mb-6">
              <label htmlFor="language-select" className="block text-sm font-medium text-blue-100 mb-2">
                Select Video Language
              </label>
              <select
                id="language-select"
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-4 py-3 bg-white/90 text-gray-800 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent shadow-lg transition-all duration-200"
              >
                <option value="english">English</option>
                <option value="hindi">Hindi/Urdu</option>
                <option value="telugu">Telugu</option>
              </select>
            </div>

            <div className="max-w-4xl mx-auto mb-6">
              <div className="relative w-full h-[400px] rounded-2xl shadow-lg overflow-hidden">
                <iframe
                  src={videoUrls[selectedLanguage as keyof typeof videoUrls]}
                  title="Advanced Accounting Simulator Introduction"
                  className="w-full h-full rounded-2xl"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
          
          <button
            onClick={onStartLearning}
            className="mt-8 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2 mx-auto"
          >
            <span>Start Learning</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
          <div className="bg-blue-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Theory + Practice</h3>
          <p className="text-gray-600">Learn concepts with interactive examples and real-world scenarios</p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
          <div className="bg-green-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <Calculator className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Interactive Calculators</h3>
          <p className="text-gray-600">Practice with hands-on tools that reinforce learning</p>
        </div>
        
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
          <div className="bg-purple-100 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Progress Tracking</h3>
          <p className="text-gray-600">Monitor your learning journey with detailed progress indicators</p>
        </div>
      </div>

      {/* Units Section */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Course Units</h2>
          <p className="text-gray-600 text-lg">Explore our comprehensive curriculum covering all major accounting topics</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {units.map((unit) => (
            <div key={unit.id} className="group">
              <div className={`bg-gradient-to-br ${unit.bgColor} rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-white p-3 rounded-xl shadow-sm">
                    {unit.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-lg">{unit.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {unit.description}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 font-medium">B.Com Level</span>
                    <div className={`bg-gradient-to-r ${unit.color} text-white px-3 py-1 rounded-full text-xs font-medium`}>
                      Advanced
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
