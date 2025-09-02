import React, { useState } from 'react';
import { Building2, BookOpen } from 'lucide-react';

interface CompanyAccountsProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const CompanyAccounts: React.FC<CompanyAccountsProps> = ({ onProgressUpdate }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Building2 className="w-8 h-8 text-green-600 mr-3" />
            Company Final Accounts
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
              <h4 className="font-semibold text-green-800 mb-4">Balance Sheet Format</h4>
              <div className="text-sm space-y-2">
                <div className="bg-white p-3 rounded">
                  <p className="font-medium">I. Equity and Liabilities</p>
                  <ul className="ml-4 text-xs text-gray-600 space-y-1">
                    <li>• Shareholders' Funds</li>
                    <li>• Non-current Liabilities</li>
                    <li>• Current Liabilities</li>
                  </ul>
                </div>
                <div className="bg-white p-3 rounded">
                  <p className="font-medium">II. Assets</p>
                  <ul className="ml-4 text-xs text-gray-600 space-y-1">
                    <li>• Non-current Assets</li>
                    <li>• Current Assets</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
              <h4 className="font-semibold text-blue-800 mb-4">P&L Statement Format</h4>
              <div className="text-sm space-y-2">
                <div className="bg-white p-3 rounded">
                  <p className="font-medium">Revenue from Operations</p>
                  <p className="text-xs text-gray-600">Less: Cost of Revenue from Operations</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <p className="font-medium">Other Income</p>
                  <p className="text-xs text-gray-600">Less: Total Expenses</p>
                </div>
                <div className="bg-white p-3 rounded">
                  <p className="font-medium">Profit Before Tax</p>
                  <p className="text-xs text-gray-600">Less: Tax Expense</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-orange-50 border-l-4 border-orange-400 p-6 rounded-r-lg">
            <h4 className="font-semibold text-orange-800 mb-3">Profit Prior to Incorporation</h4>
            <p className="text-sm text-orange-700 mb-3">
              When a company purchases a running business, profits earned before incorporation date need special treatment.
            </p>
            <div className="bg-white p-4 rounded-lg">
              <h5 className="font-medium text-gray-800 mb-2">Treatment:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Not available for dividend distribution</li>
                <li>• Treated as capital reserve</li>
                <li>• Shown separately in Balance Sheet</li>
                <li>• Calculate based on time ratio method</li>
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Companies Act 2013 Requirements</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-medium text-purple-800 mb-2">Schedule III</h5>
                <p className="text-xs text-purple-700">Prescribes format for financial statements</p>
              </div>
              <div className="bg-teal-50 rounded-lg p-4">
                <h5 className="font-medium text-teal-800 mb-2">Disclosure Requirements</h5>
                <p className="text-xs text-teal-700">Mandatory notes and additional information</p>
              </div>
              <div className="bg-pink-50 rounded-lg p-4">
                <h5 className="font-medium text-pink-800 mb-2">Audit & Filing</h5>
                <p className="text-xs text-pink-700">Annual filing with Registrar of Companies</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyAccounts;