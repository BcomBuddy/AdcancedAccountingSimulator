import React, { useState } from 'react';
import { Calculator, BookOpen, CheckCircle, AlertCircle } from 'lucide-react';

interface PartnershipCapitalProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const PartnershipCapital: React.FC<PartnershipCapitalProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [formData, setFormData] = useState({
    partnerA: '',
    partnerB: '',
    profitA: '',
    profitB: '',
    interestRate: '',
    drawingsA: '',
    drawingsB: ''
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

  const calculateCapitalAccounts = () => {
    const partnerACapital = parseFloat(formData.partnerA) || 0;
    const partnerBCapital = parseFloat(formData.partnerB) || 0;
    const profitShareA = parseFloat(formData.profitA) || 0;
    const profitShareB = parseFloat(formData.profitB) || 0;
    const interestRate = parseFloat(formData.interestRate) || 0;
    const drawingsA = parseFloat(formData.drawingsA) || 0;
    const drawingsB = parseFloat(formData.drawingsB) || 0;

    const interestOnCapitalA = (partnerACapital * interestRate) / 100;
    const interestOnCapitalB = (partnerBCapital * interestRate) / 100;

    const totalCapitalA = partnerACapital + profitShareA + interestOnCapitalA - drawingsA;
    const totalCapitalB = partnerBCapital + profitShareB + interestOnCapitalB - drawingsB;

    setResults({
      interestOnCapitalA,
      interestOnCapitalB,
      totalCapitalA,
      totalCapitalB,
      grandTotal: totalCapitalA + totalCapitalB
    });

    setShowSolution(true);
    onProgressUpdate('partnership-capital', 85);
  };

  const resetCalculator = () => {
    setFormData({
      partnerA: '',
      partnerB: '',
      profitA: '',
      profitB: '',
      interestRate: '',
      drawingsA: '',
      drawingsB: ''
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
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Partnership Capital Accounts</h3>
                
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
                  <h4 className="text-lg font-semibold text-blue-800 mb-3">Key Concepts</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">Fixed Capital Method</h5>
                      <p className="text-gray-600">Capital remains unchanged throughout the partnership term. All adjustments are made through Current Account.</p>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">Fluctuating Capital Method</h5>
                      <p className="text-gray-600">Capital changes with profits, losses, drawings, and other adjustments directly in Capital Account.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                  <div className="flex items-center mb-2">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
                    <h4 className="font-semibold text-yellow-800">Important Formula</h4>
                  </div>
                  <div className="text-sm text-yellow-700 space-y-2">
                    <p><strong>Closing Capital = Opening Capital + Profit Share + Interest on Capital - Drawings</strong></p>
                    <p><strong>Interest on Capital = Capital × Interest Rate × (Time Period / 12)</strong></p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Journal Entries</h4>
                  <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                    <div className="space-y-2">
                      <div>Interest on Capital A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                      <div className="ml-8">To Partner's Capital A/c</div>
                      <div className="text-gray-600 italic ml-4">(Interest on capital provided to partners)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Partnership Capital Calculator</h3>
                <p className="text-gray-600 mb-4">Enter the partnership details to calculate capital accounts</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Partner A Details */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Partner A Details</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Initial Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.partnerA}
                        onChange={(e) => handleInputChange('partnerA', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'partnerA')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter initial capital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profit Share (₹)</label>
                      <input
                        type="number"
                        value={formData.profitA}
                        onChange={(e) => handleInputChange('profitA', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'profitA')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter profit share"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Drawings (₹)</label>
                      <input
                        type="number"
                        value={formData.drawingsA}
                        onChange={(e) => handleInputChange('drawingsA', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'drawingsA')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter drawings amount"
                      />
                    </div>
                  </div>

                  {/* Partner B Details */}
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Partner B Details</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Initial Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.partnerB}
                        onChange={(e) => handleInputChange('partnerB', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'partnerB')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter initial capital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profit Share (₹)</label>
                      <input
                        type="number"
                        value={formData.profitB}
                        onChange={(e) => handleInputChange('profitB', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'profitB')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter profit share"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Drawings (₹)</label>
                      <input
                        type="number"
                        value={formData.drawingsB}
                        onChange={(e) => handleInputChange('drawingsB', e.target.value)}
                        onKeyDown={(e) => handleBackspace(e, 'drawingsB')}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter drawings amount"
                      />
                    </div>
                  </div>
                </div>

                {/* Common Details */}
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-800 mb-4">Common Details</h4>
                  <div className="w-full md:w-1/2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Interest on Capital Rate (%)</label>
                    <input
                      type="number"
                      value={formData.interestRate}
                      onChange={(e) => handleInputChange('interestRate', e.target.value)}
                      onKeyDown={(e) => handleBackspace(e, 'interestRate')}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter interest rate"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 mt-6">
                  <button
                    onClick={calculateCapitalAccounts}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                  >
                    Calculate Capital Accounts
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
                    <h3 className="text-xl font-bold text-gray-800">Solution & Results</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">Partner A Account</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Initial Capital:</span>
                          <span className="font-medium">₹{parseFloat(formData.partnerA || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Profit Share:</span>
                          <span className="font-medium text-green-600">+₹{parseFloat(formData.profitA || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Interest on Capital:</span>
                          <span className="font-medium text-green-600">+₹{results.interestOnCapitalA.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Drawings:</span>
                          <span className="font-medium text-red-600">-₹{parseFloat(formData.drawingsA || '0').toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold">
                          <span>Final Capital:</span>
                          <span>₹{results.totalCapitalA.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-purple-50 rounded-lg p-4">
                      <h4 className="font-semibold text-purple-800 mb-3">Partner B Account</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Initial Capital:</span>
                          <span className="font-medium">₹{parseFloat(formData.partnerB || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Profit Share:</span>
                          <span className="font-medium text-green-600">+₹{parseFloat(formData.profitB || '0').toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Interest on Capital:</span>
                          <span className="font-medium text-green-600">+₹{results.interestOnCapitalB.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Drawings:</span>
                          <span className="font-medium text-red-600">-₹{parseFloat(formData.drawingsB || '0').toLocaleString()}</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold">
                          <span>Final Capital:</span>
                          <span>₹{results.totalCapitalB.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-green-800">Total Partnership Capital:</h4>
                      <span className="text-2xl font-bold text-green-800">₹{results.grandTotal.toLocaleString()}</span>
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

export default PartnershipCapital;