import React, { useState } from 'react';
import { Calculator, BookOpen, XCircle } from 'lucide-react';

interface PartnershipDissolutionProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const PartnershipDissolution: React.FC<PartnershipDissolutionProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('concept')}
            className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all ${
              activeTab === 'concept'
                ? 'border-b-2 border-red-500 text-red-600 bg-red-50'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Dissolution Process</span>
          </button>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <XCircle className="w-8 h-8 text-red-600 mr-3" />
              Dissolution of Partnership
            </h3>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6">
              <h4 className="font-semibold text-red-800 mb-4">Dissolution Process Steps</h4>
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Stop Business Operations', desc: 'Cease all business activities and new transactions' },
                  { step: 2, title: 'Prepare Realization Account', desc: 'Record all assets and liabilities for disposal' },
                  { step: 3, title: 'Sell Assets & Pay Liabilities', desc: 'Convert assets to cash and settle all debts' },
                  { step: 4, title: 'Distribute Remaining Cash', desc: 'Pay partners as per their capital and profit sharing ratio' }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 bg-white rounded-lg p-4">
                    <div className="bg-red-100 text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-1">{item.title}</h5>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
              <h4 className="font-semibold text-yellow-800 mb-3">Realization Account Format</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-300">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border border-gray-300 p-2 text-left">Particulars (Dr.)</th>
                      <th className="border border-gray-300 p-2 text-right">Amount</th>
                      <th className="border border-gray-300 p-2 text-left">Particulars (Cr.)</th>
                      <th className="border border-gray-300 p-2 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-xs">
                    <tr>
                      <td className="border border-gray-300 p-2">To Various Assets</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                      <td className="border border-gray-300 p-2">By Various Liabilities</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2">To Dissolution Expenses</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                      <td className="border border-gray-300 p-2">By Sale of Assets</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 p-2">To Partners' Capital</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                      <td className="border border-gray-300 p-2">(Profit on realization)</td>
                      <td className="border border-gray-300 p-2 text-right">-</td>
                    </tr>
                    <tr className="bg-gray-50 font-semibold">
                      <td className="border border-gray-300 p-2">Total</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                      <td className="border border-gray-300 p-2">Total</td>
                      <td className="border border-gray-300 p-2 text-right">xxx</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnershipDissolution;