import React, { useState } from 'react';
import { DollarSign, Calculator, BookOpen, CheckCircle } from 'lucide-react';

interface SharesValuationProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const SharesValuation: React.FC<SharesValuationProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [selectedMethod, setSelectedMethod] = useState('netAssets');
  const [formData, setFormData] = useState({
    totalAssets: '',
    totalLiabilities: '',
    shareCapital: '',
    reserves: '',
    dividendRate: '',
    marketRate: '',
    faceValue: '',
    expectedDividend: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateShareValue = () => {
    const assets = parseFloat(formData.totalAssets) || 0;
    const liabilities = parseFloat(formData.totalLiabilities) || 0;
    const capital = parseFloat(formData.shareCapital) || 0;
    const reserves = parseFloat(formData.reserves) || 0;
    const dividendRate = parseFloat(formData.dividendRate) || 0;
    const marketRate = parseFloat(formData.marketRate) || 0;
    const faceValue = parseFloat(formData.faceValue) || 0;
    const expectedDividend = parseFloat(formData.expectedDividend) || 0;

    let shareValue = 0;
    let calculation = '';

    if (selectedMethod === 'netAssets') {
      const netAssets = assets - liabilities;
      const totalShares = capital / faceValue;
      shareValue = netAssets / totalShares;
      calculation = `Net Assets (₹${netAssets.toLocaleString()}) ÷ Total Shares (${totalShares.toLocaleString()}) = ₹${shareValue.toFixed(2)}`;
    } else if (selectedMethod === 'yield') {
      const annualDividend = (faceValue * dividendRate) / 100;
      shareValue = (annualDividend * 100) / marketRate;
      calculation = `(Annual Dividend ₹${annualDividend} × 100) ÷ Market Rate ${marketRate}% = ₹${shareValue.toFixed(2)}`;
    } else if (selectedMethod === 'fair') {
      const netAssets = assets - liabilities;
      const totalShares = capital / faceValue;
      const assetValue = netAssets / totalShares;
      const yieldValue = expectedDividend > 0 ? (expectedDividend * 100) / marketRate : 0;
      shareValue = (assetValue + yieldValue) / 2;
      calculation = `(Net Asset Value ₹${assetValue.toFixed(2)} + Yield Value ₹${yieldValue.toFixed(2)}) ÷ 2 = ₹${shareValue.toFixed(2)}`;
    }

    setResults({
      shareValue,
      calculation,
      method: selectedMethod,
      netAssets: assets - liabilities,
      totalShares: capital / faceValue
    });

    onProgressUpdate('shares-valuation', 88);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          {[
            { id: 'concept', label: 'Methods', icon: <BookOpen className="w-4 h-4" /> },
            { id: 'calculator', label: 'Calculator', icon: <Calculator className="w-4 h-4" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-all ${
                activeTab === tab.id
                  ? 'border-b-2 border-blue-500 text-blue-600 bg-blue-50'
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
                <DollarSign className="w-8 h-8 text-blue-600 mr-3" />
                Share Valuation Methods
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                  <h4 className="font-semibold text-green-800 mb-3">Net Assets Method</h4>
                  <p className="text-sm text-green-700 mb-4">
                    Value per Share = Net Assets ÷ Number of Shares
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Process:</h5>
                    <ol className="text-xs text-gray-600 space-y-1">
                      <li>1. Calculate Net Assets (Assets - Liabilities)</li>
                      <li>2. Determine total number of shares</li>
                      <li>3. Divide net assets by total shares</li>
                    </ol>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-800 mb-3">Yield Method</h4>
                  <p className="text-sm text-blue-700 mb-4">
                    Value = (Expected Dividend ÷ Market Rate) × 100
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Based on:</h5>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Expected annual dividend</li>
                      <li>• Prevailing market interest rate</li>
                      <li>• Future earning capacity</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                  <h4 className="font-semibold text-purple-800 mb-3">Fair Value Method</h4>
                  <p className="text-sm text-purple-700 mb-4">
                    Average of Net Assets and Yield Methods
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Advantage:</h5>
                    <p className="text-xs text-gray-600">
                      Combines asset backing with earning capacity for more realistic valuation
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                <h4 className="font-semibold text-yellow-800 mb-3">Factors Affecting Share Value</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ul className="text-sm text-yellow-700 space-y-2">
                    <li>• Company's financial performance</li>
                    <li>• Asset quality and market values</li>
                    <li>• Dividend policy and history</li>
                    <li>• Growth prospects</li>
                  </ul>
                  <ul className="text-sm text-yellow-700 space-y-2">
                    <li>• Market conditions</li>
                    <li>• Industry outlook</li>
                    <li>• Management quality</li>
                    <li>• Liquidity of shares</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Share Valuation Calculator</h3>
                
                {/* Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Select Valuation Method:</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { id: 'netAssets', label: 'Net Assets Method' },
                      { id: 'yield', label: 'Yield Method' },
                      { id: 'fair', label: 'Fair Value Method' }
                    ].map((method) => (
                      <label key={method.id} className="cursor-pointer">
                        <input
                          type="radio"
                          name="method"
                          value={method.id}
                          checked={selectedMethod === method.id}
                          onChange={(e) => setSelectedMethod(e.target.value)}
                          className="sr-only"
                        />
                        <div className={`p-3 border-2 rounded-lg text-center transition-all ${
                          selectedMethod === method.id
                            ? 'border-blue-500 bg-blue-100 text-blue-800'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <span className="text-sm font-medium">{method.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Company Financials</h4>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Total Assets (₹)</label>
                      <input
                        type="number"
                        value={formData.totalAssets}
                        onChange={(e) => handleInputChange('totalAssets', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter total assets"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Total Liabilities (₹)</label>
                      <input
                        type="number"
                        value={formData.totalLiabilities}
                        onChange={(e) => handleInputChange('totalLiabilities', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter total liabilities"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Share Capital (₹)</label>
                      <input
                        type="number"
                        value={formData.shareCapital}
                        onChange={(e) => handleInputChange('shareCapital', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter share capital"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Face Value per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.faceValue}
                        onChange={(e) => handleInputChange('faceValue', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter face value"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Market & Dividend Data</h4>
                    {(selectedMethod === 'yield' || selectedMethod === 'fair') && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Dividend Rate (%)</label>
                          <input
                            type="number"
                            value={formData.dividendRate}
                            onChange={(e) => handleInputChange('dividendRate', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter dividend rate"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Market Interest Rate (%)</label>
                          <input
                            type="number"
                            value={formData.marketRate}
                            onChange={(e) => handleInputChange('marketRate', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter market rate"
                          />
                        </div>
                        {selectedMethod === 'fair' && (
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Expected Annual Dividend (₹)</label>
                            <input
                              type="number"
                              value={formData.expectedDividend}
                              onChange={(e) => handleInputChange('expectedDividend', e.target.value)}
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              placeholder="Enter expected dividend"
                            />
                          </div>
                        )}
                      </>
                    )}
                    
                    <div className="bg-purple-50 rounded-lg p-4 mt-6">
                      <h5 className="font-medium text-purple-800 mb-2">Method Description:</h5>
                      <p className="text-xs text-purple-700">
                        {selectedMethod === 'netAssets' && "Values shares based on the company's net worth divided by number of shares."}
                        {selectedMethod === 'yield' && "Values shares based on expected dividend yield compared to market rates."}
                        {selectedMethod === 'fair' && "Combines net asset value and yield value for comprehensive valuation."}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={calculateShareValue}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all mt-6"
                >
                  Calculate Share Value
                </button>
              </div>

              {results && (
                <div className="bg-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">Share Valuation Result</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">Calculation Details</h4>
                      <div className="space-y-2 text-sm">
                        {selectedMethod === 'netAssets' && (
                          <>
                            <div className="flex justify-between">
                              <span>Net Assets:</span>
                              <span className="font-medium">₹{results.netAssets.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Total Shares:</span>
                              <span className="font-medium">{results.totalShares.toLocaleString()}</span>
                            </div>
                          </>
                        )}
                        <div className="mt-3 p-3 bg-white rounded border">
                          <p className="text-xs text-gray-600 mb-2">Calculation Method:</p>
                          <p className="font-mono text-sm">{results.calculation}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-3">Final Result</h4>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-2">Value per Share</p>
                        <p className="text-3xl font-bold text-green-800">₹{results.shareValue.toFixed(2)}</p>
                        <p className="text-xs text-green-600 mt-2 capitalize">{results.method.replace(/([A-Z])/g, ' $1')} Method</p>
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

export default SharesValuation;