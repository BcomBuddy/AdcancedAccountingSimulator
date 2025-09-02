import React, { useState } from 'react';
import { Calculator, BookOpen, CheckCircle, UserPlus } from 'lucide-react';

interface PartnershipAdmissionProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const PartnershipAdmission: React.FC<PartnershipAdmissionProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [formData, setFormData] = useState({
    oldPartnerA: '',
    oldPartnerB: '',
    newPartnerCapital: '',
    newPartnerShare: '',
    goodwill: '',
    premiumPaid: ''
  });
  const [results, setResults] = useState<any>(null);
  const [showSolution, setShowSolution] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleBackspace = (e: React.KeyboardEvent, field: string) => {
    if (e.key === 'Backspace' && formData[field as keyof typeof formData] === '') {
      setFormData(prev => ({ ...prev, [field]: '' }));
    }
  };

  const calculateAdmission = () => {
    const oldCapitalA = parseFloat(formData.oldPartnerA) || 0;
    const oldCapitalB = parseFloat(formData.oldPartnerB) || 0;
    const newCapital = parseFloat(formData.newPartnerCapital) || 0;
    const newShare = parseFloat(formData.newPartnerShare) || 0;
    const goodwill = parseFloat(formData.goodwill) || 0;
    const premium = parseFloat(formData.premiumPaid) || 0;

    const totalOldCapital = oldCapitalA + oldCapitalB;
    const goodwillShare = (goodwill * newShare) / 100;
    const oldPartnerGoodwillA = goodwillShare / 2; // Assuming equal sharing
    const oldPartnerGoodwillB = goodwillShare / 2;

    const newTotalCapital = totalOldCapital + newCapital;
    const adjustedCapitalA = oldCapitalA + oldPartnerGoodwillA;
    const adjustedCapitalB = oldCapitalB + oldPartnerGoodwillB;

    setResults({
      totalOldCapital,
      goodwillShare,
      oldPartnerGoodwillA,
      oldPartnerGoodwillB,
      adjustedCapitalA,
      adjustedCapitalB,
      newTotalCapital: newTotalCapital + premium
    });

    setShowSolution(true);
    onProgressUpdate('partnership-admission', 88);
  };

  const resetCalculator = () => {
    setFormData({
      oldPartnerA: '',
      oldPartnerB: '',
      newPartnerCapital: '',
      newPartnerShare: '',
      goodwill: '',
      premiumPaid: ''
    });
    setResults(null);
    setShowSolution(false);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'concept', label: 'Concept', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'calculator', label: 'Interactive Calculator', icon: <Calculator className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all ${
                activeTab === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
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
              <div className="prose max-w-none">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <UserPlus className="w-8 h-8 text-blue-600 mr-3" />
                  Admission of a New Partner
                </h3>
                
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
                  <h4 className="text-lg font-semibold text-green-800 mb-3">Key Adjustments Required</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <h5 className="font-semibold text-gray-800 mb-2">1. Goodwill Adjustment</h5>
                      <p className="text-gray-600">New partner compensates old partners for their share of goodwill</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <h5 className="font-semibold text-gray-800 mb-2">2. Revaluation of Assets</h5>
                      <p className="text-gray-600">Assets and liabilities revalued to reflect current market values</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <h5 className="font-semibold text-gray-800 mb-2">3. New Profit Sharing Ratio</h5>
                      <p className="text-gray-600">Partners agree on new profit and loss sharing arrangement</p>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <h5 className="font-semibold text-gray-800 mb-2">4. Capital Adjustment</h5>
                      <p className="text-gray-600">Capitals adjusted as per new agreement terms</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">Important Journal Entries</h4>
                  <div className="text-sm text-blue-700 space-y-4 font-mono">
                    <div className="bg-white rounded p-3">
                      <div className="font-semibold mb-2">For Goodwill Adjustment:</div>
                      <div>New Partner's Capital A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                      <div className="ml-8">To Old Partners' Capital A/c</div>
                      <div className="text-gray-600 italic ml-4">(Goodwill share to old partners)</div>
                    </div>
                    <div className="bg-white rounded p-3">
                      <div className="font-semibold mb-2">For Capital Contribution:</div>
                      <div>Bank A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                      <div className="ml-8">To New Partner's Capital A/c</div>
                      <div className="text-gray-600 italic ml-4">(Capital brought by new partner)</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Step-by-Step Process</h4>
                  <div className="space-y-3">
                    {[
                      'Calculate sacrificing ratio of old partners',
                      'Determine goodwill value and new partner\'s share',
                      'Pass journal entry for goodwill adjustment',
                      'Record new partner\'s capital contribution',
                      'Adjust capitals as per new profit sharing ratio',
                      'Prepare new Balance Sheet'
                    ].map((step, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">New Partner Admission Calculator</h3>
                <p className="text-gray-600 mb-4">Calculate adjustments required when admitting a new partner</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Old Partners' Details */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Old Partners' Capital</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Partner A Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.oldPartnerA}
                        onChange={(e) => handleInputChange('oldPartnerA', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'oldPartnerA')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter Partner A capital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Partner B Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.oldPartnerB}
                        onChange={(e) => handleInputChange('oldPartnerB', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'oldPartnerB')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter Partner B capital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Goodwill Value (₹)</label>
                      <input
                        type="number"
                        value={formData.goodwill}
                        onChange={(e) => handleInputChange('goodwill', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'goodwill')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter goodwill value"
                      />
                    </div>
                  </div>

                  {/* New Partner Details */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">New Partner Details</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Capital Contribution (₹)</label>
                      <input
                        type="number"
                        value={formData.newPartnerCapital}
                        onChange={(e) => handleInputChange('newPartnerCapital', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'newPartnerCapital')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter capital amount"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profit Share (%)</label>
                      <input
                        type="number"
                        value={formData.newPartnerShare}
                        onChange={(e) => handleInputChange('newPartnerShare', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'newPartnerShare')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter profit share percentage"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Premium Paid (₹)</label>
                      <input
                        type="number"
                        value={formData.premiumPaid}
                        onChange={(e) => handleInputChange('premiumPaid', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'premiumPaid')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Enter premium amount"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 mt-6">
                  <button
                    onClick={calculateAdmission}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                  >
                    Calculate Admission Adjustments
                  </button>
                  <button
                    onClick={resetCalculator}
                    className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-all"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Results Display */}
              {showSolution && results && (
                <div className="bg-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">Admission Calculations</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">Goodwill Adjustments</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>New Partner's Goodwill Share:</span>
                          <span className="font-medium">₹{results.goodwillShare.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Partner A receives:</span>
                          <span className="font-medium text-green-600">+₹{results.oldPartnerGoodwillA.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Partner B receives:</span>
                          <span className="font-medium text-green-600">+₹{results.oldPartnerGoodwillB.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-800 mb-3">Adjusted Capitals</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Partner A Final Capital:</span>
                          <span className="font-medium">₹{results.adjustedCapitalA.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Partner B Final Capital:</span>
                          <span className="font-medium">₹{results.adjustedCapitalB.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>New Partner Capital:</span>
                          <span className="font-medium">₹{parseFloat(formData.newPartnerCapital || '0').toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-green-800">Total Partnership Capital After Admission:</h4>
                      <span className="text-2xl font-bold text-green-800">₹{results.newTotalCapital.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mt-6 bg-yellow-50 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-800 mb-3">Journal Entry</h4>
                    <div className="font-mono text-sm text-yellow-700 space-y-1">
                      <div>Bank A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr. ₹{parseFloat(formData.newPartnerCapital || '0').toLocaleString()}</div>
                      <div className="ml-8">To New Partner's Capital A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;₹{parseFloat(formData.newPartnerCapital || '0').toLocaleString()}</div>
                      <div className="text-gray-600 italic text-xs mt-2">(Capital brought by new partner)</div>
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

export default PartnershipAdmission;