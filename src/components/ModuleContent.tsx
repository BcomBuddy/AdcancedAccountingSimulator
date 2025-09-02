import React from 'react';
import PartnershipCapital from './modules/PartnershipCapital';
import PartnershipAdmission from './modules/PartnershipAdmission';
import PartnershipRetirement from './modules/PartnershipRetirement';
import PartnershipDissolution from './modules/PartnershipDissolution';
import PartnershipInsolvency from './modules/PartnershipInsolvency';
import SharesIssue from './modules/SharesIssue';
import DebentureMgmt from './modules/DebentureMgmt';
import CompanyAccounts from './modules/CompanyAccounts';
import GoodwillValuation from './modules/GoodwillValuation';
import SharesValuation from './modules/SharesValuation';

interface Module {
  id: string;
  title: string;
  unit: string;
  icon: React.ReactNode;
  topics: string[];
}

interface ModuleContentProps {
  module: Module;
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const ModuleContent: React.FC<ModuleContentProps> = ({ module, onProgressUpdate }) => {
  if (!module) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">📚</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome to Advanced Accounting</h2>
        <p className="text-gray-600">Select a module from the sidebar to begin your learning journey</p>
      </div>
    );
  }

  const renderModuleComponent = () => {
    switch (module.id) {
      case 'partnership-capital':
        return <PartnershipCapital onProgressUpdate={onProgressUpdate} />;
      case 'partnership-admission':
        return <PartnershipAdmission onProgressUpdate={onProgressUpdate} />;
      case 'partnership-retirement':
        return <PartnershipRetirement onProgressUpdate={onProgressUpdate} />;
      case 'partnership-dissolution':
        return <PartnershipDissolution onProgressUpdate={onProgressUpdate} />;
      case 'partnership-insolvency':
        return <PartnershipInsolvency onProgressUpdate={onProgressUpdate} />;
      case 'shares-issue':
        return <SharesIssue onProgressUpdate={onProgressUpdate} />;
      case 'debenture-mgmt':
        return <DebentureMgmt onProgressUpdate={onProgressUpdate} />;
      case 'company-accounts':
        return <CompanyAccounts onProgressUpdate={onProgressUpdate} />;
      case 'goodwill-valuation':
        return <GoodwillValuation onProgressUpdate={onProgressUpdate} />;
      case 'shares-valuation':
        return <SharesValuation onProgressUpdate={onProgressUpdate} />;
      default:
        return (
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <p className="text-gray-600">Module content not found</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg p-8 text-white">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white/20 p-3 rounded-xl">
            {React.cloneElement(module.icon as React.ReactElement, {
              className: "w-8 h-8 text-white"
            })}
          </div>
          <div>
            <p className="text-blue-100 font-medium mb-1">{module.unit}</p>
            <h1 className="text-3xl font-bold">{module.title}</h1>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {module.topics.map((topic, index) => (
            <div key={index} className="bg-white/10 rounded-lg p-3 backdrop-blur-sm">
              <p className="text-sm font-medium">{topic}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Module Component */}
      {renderModuleComponent()}
    </div>
  );
};

export default ModuleContent;