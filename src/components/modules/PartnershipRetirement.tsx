import React, { useState } from 'react';
import { Calculator, BookOpen, CheckCircle, UserMinus } from 'lucide-react';

interface PartnershipRetirementProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const PartnershipRetirement: React.FC<PartnershipRetirementProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [formData, setFormData] = useState({
    retiringCapital: '',
    goodwillValue: '',
    retiringShare: '',
    accumulatedProfits: '',
    revaluationGain: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateRetirement = () => {
    const capital = parseFloat(formData.retiringCapital) || 0;
    const goodwill = parseFloat(formData.goodwillValue) || 0;
    const share = parseFloat(formData.retiringShare) || 0;
    const profits = parseFloat(formData.accumulatedProfits) || 0;
    const revaluation = parseFloat(formData.revaluationGain) || 0;

    const goodwillShare = (goodwill * share) / 100;
    const profitShare = (profits * share) / 100;
    const revaluationShare = (revaluation * share) / 100;
    const totalDue = capital + goodwillShare + profitShare + revaluationShare;

    setResults({
      goodwillShare,
      profitShare,
      revaluationShare,
      totalDue
    });

    onProgressUpdate('partnership-retirement', 90);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'concept', label: 'Concept', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'calculator', label: 'Calculator', icon: <Calculator className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all ${
                activeTab === tab.id
                  ? 'border-b-2 border-red-500 text-red-600 bg-red-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'concept' && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                <UserMinus className="w-8 h-8 text-red-600 mr-3" />
                Retirement & Death of Partner
              </h3>
              
              <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6">
                <h4 className="font-semibold text-red-800 mb-4">Settlement Components</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-semibold text-gray-800 mb-2">1. Capital Balance</h5>
                    <p className="text-sm text-gray-600">Outstanding capital amount in partner's account</p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-semibold text-gray-800 mb-2">2. Goodwill Share</h5>
                    <p className="text-sm text-gray-600">Partner's share in firm's goodwill value</p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-semibold text-gray-800 mb-2">3. Accumulated Profits</h5>
                    <p className="text-sm text-gray-600">Share in undistributed profits and reserves</p>
                  </div>
                  <div className="bg-white rounded-lg p-4">
                    <h5 className="font-semibold text-gray-800 mb-2">4. Revaluation Gains</h5>
                    <p className="text-sm text-gray-600">Share in asset revaluation gains</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Retirement Settlement Calculator</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Retiring Partner's Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.retiringCapital}
                        onChange={(e) => handleInputChange('retiringCapital', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                        placeholder="Enter capital amount"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Goodwill Value (₹)</label>
                      <input
                        type="number"
                        value={formData.goodwillValue}
                        onChange={(e) => handleInputChange('goodwillValue', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                        placeholder="Enter goodwill value"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profit Share (%)</label>
                      <input
                        type="number"
                        value={formData.retiringShare}
                        onChange={(e) => handleInputChange('retiringShare', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                        placeholder="Enter profit share"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Accumulated Profits (₹)</label>
                      <input
                        type="number"
                        value={formData.accumulatedProfits}
                        onChange={(e) => handleInputChange('accumulatedProfits', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                        placeholder="Enter accumulated profits"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Revaluation Gain (₹)</label>
                      <input
                        type="number"
                        value={formData.revaluationGain}
                        onChange={(e) => handleInputChange('revaluationGain', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
                        placeholder="Enter revaluation gain"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={calculateRetirement}
                  className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-red-700 hover:to-orange-700 transition-all mt-6"
                >
                  Calculate Settlement Amount
                </button>
              </div>

              {results && (
                <div className="bg-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">Settlement Calculation</h3>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span>Capital Balance:</span>
                          <span className="font-medium">₹{parseFloat(formData.retiringCapital || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Share of Goodwill:</span>
                          <span className="font-medium text-green-600">+₹{results.goodwillShare.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Share of Profits:</span>
                          <span className="font-medium text-green-600">+₹{results.profitShare.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revaluation Share:</span>
                          <span className="font-medium text-green-600">+₹{results.revaluationShare.toLocaleString()}</span>
                        </div>
                        <hr className="my-2" />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total Amount Due:</span>
                          <span className="text-green-800">₹{results.totalDue.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnershipRetirement;