import React, { useState } from 'react';
import { TrendingUp, Calculator, BookOpen, CheckCircle } from 'lucide-react';

interface GoodwillValuationProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const GoodwillValuation: React.FC<GoodwillValuationProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [selectedMethod, setSelectedMethod] = useState('average');
  const [formData, setFormData] = useState({
    profit1: '',
    profit2: '',
    profit3: '',
    profit4: '',
    profit5: '',
    normalRate: '',
    capitalEmployed: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateGoodwill = () => {
    const profits = [
      parseFloat(formData.profit1) || 0,
      parseFloat(formData.profit2) || 0,
      parseFloat(formData.profit3) || 0,
      parseFloat(formData.profit4) || 0,
      parseFloat(formData.profit5) || 0
    ].filter(p => p > 0);

    const avgProfit = profits.reduce((sum, profit) => sum + profit, 0) / profits.length;
    const normalRate = parseFloat(formData.normalRate) || 0;
    const capital = parseFloat(formData.capitalEmployed) || 0;

    let goodwill = 0;
    let calculation = '';

    if (selectedMethod === 'average') {
      goodwill = avgProfit * (selectedMethod === 'average' ? 3 : 1); // Assuming 3 years purchase
      calculation = `Average Profit (₹${avgProfit.toLocaleString()}) × 3 years = ₹${goodwill.toLocaleString()}`;
    } else if (selectedMethod === 'super') {
      const normalProfit = (capital * normalRate) / 100;
      const superProfit = avgProfit - normalProfit;
      goodwill = superProfit * 3; // 3 years purchase of super profits
      calculation = `Super Profit (₹${superProfit.toLocaleString()}) × 3 years = ₹${goodwill.toLocaleString()}`;
    } else if (selectedMethod === 'capitalization') {
      goodwill = (avgProfit * 100) / normalRate - capital;
      calculation = `Capitalized Value (₹${((avgProfit * 100) / normalRate).toLocaleString()}) - Capital Employed (₹${capital.toLocaleString()}) = ₹${goodwill.toLocaleString()}`;
    }

    setResults({
      avgProfit,
      goodwill,
      calculation,
      method: selectedMethod
    });

    onProgressUpdate('goodwill-valuation', 95);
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
                  ? 'border-b-2 border-green-500 text-green-600 bg-green-50'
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
                <TrendingUp className="w-8 h-8 text-green-600 mr-3" />
                Goodwill Valuation Methods
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-800 mb-3">Average Profits Method</h4>
                  <p className="text-sm text-blue-700 mb-4">
                    Goodwill = Average Profits × Number of Years Purchase
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Steps:</h5>
                    <ol className="text-xs text-gray-600 space-y-1">
                      <li>1. Calculate average profits of past years</li>
                      <li>2. Multiply by agreed years of purchase</li>
                      <li>3. Usually 2-5 years purchase is considered</li>
                    </ol>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
                  <h4 className="font-semibold text-purple-800 mb-3">Super Profits Method</h4>
                  <p className="text-sm text-purple-700 mb-4">
                    Goodwill = Super Profits × Number of Years Purchase
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Formula:</h5>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p>Super Profits = Average Profits - Normal Profits</p>
                      <p>Normal Profits = Capital × Normal Rate</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6">
                  <h4 className="font-semibold text-green-800 mb-3">Capitalization Method</h4>
                  <p className="text-sm text-green-700 mb-4">
                    Goodwill = Capitalized Value - Capital Employed
                  </p>
                  <div className="bg-white rounded-lg p-3">
                    <h5 className="font-medium text-gray-800 mb-2">Formula:</h5>
                    <div className="text-xs text-gray-600 space-y-1">
                      <p>Capitalized Value = (Average Profits × 100) / Normal Rate</p>
                      <p>Goodwill = Capitalized Value - Capital</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                <h4 className="font-semibold text-yellow-800 mb-3">Important Notes</h4>
                <ul className="text-sm text-yellow-700 space-y-2">
                  <li>• Adjust profits for abnormal items before calculation</li>
                  <li>• Consider only maintainable profits for valuation</li>
                  <li>• Normal rate of return varies by industry and risk</li>
                  <li>• Super profits method is more accurate as it considers opportunity cost</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Goodwill Valuation Calculator</h3>
                
                {/* Method Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Select Valuation Method:</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { id: 'average', label: 'Average Profits Method' },
                      { id: 'super', label: 'Super Profits Method' },
                      { id: 'capitalization', label: 'Capitalization Method' }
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
                            ? 'border-green-500 bg-green-100 text-green-800'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}>
                          <span className="text-sm font-medium">{method.label}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Profit Data Input */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Historical Profits (₹)</h4>
                    {['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'].map((year, index) => (
                      <div key={index}>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{year} Profit</label>
                        <input
                          type="number"
                          value={formData[`profit${index + 1}` as keyof typeof formData]}
                          onChange={(e) => handleInputChange(`profit${index + 1}`, e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                          placeholder={`Enter ${year.toLowerCase()} profit`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-gray-800">Additional Data</h4>
                    {(selectedMethod === 'super' || selectedMethod === 'capitalization') && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Normal Rate of Return (%)</label>
                          <input
                            type="number"
                            value={formData.normalRate}
                            onChange={(e) => handleInputChange('normalRate', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            placeholder="Enter normal rate"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Capital Employed (₹)</label>
                          <input
                            type="number"
                            value={formData.capitalEmployed}
                            onChange={(e) => handleInputChange('capitalEmployed', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                            placeholder="Enter capital employed"
                          />
                        </div>
                      </>
                    )}
                    
                    <div className="bg-blue-50 rounded-lg p-4 mt-6">
                      <h5 className="font-medium text-blue-800 mb-2">Method Description:</h5>
                      <p className="text-xs text-blue-700">
                        {selectedMethod === 'average' && "Calculates goodwill based on average profits multiplied by years of purchase."}
                        {selectedMethod === 'super' && "Uses super profits (excess over normal profits) to determine goodwill value."}
                        {selectedMethod === 'capitalization' && "Compares capitalized value of average profits with actual capital employed."}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={calculateGoodwill}
                  className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-teal-700 transition-all mt-6"
                >
                  Calculate Goodwill
                </button>
              </div>

              {results && (
                <div className="bg-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">Goodwill Valuation Result</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">Calculation Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Average Annual Profit:</span>
                          <span className="font-medium">₹{results.avgProfit.toLocaleString()}</span>
                        </div>
                        <div className="mt-3 p-3 bg-white rounded border">
                          <p className="text-xs text-gray-600 mb-2">Calculation Method:</p>
                          <p className="font-mono text-sm">{results.calculation}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-3">Final Result</h4>
                      <div className="text-center">
                        <p className="text-sm text-gray-600 mb-2">Goodwill Value</p>
                        <p className="text-3xl font-bold text-green-800">₹{results.goodwill.toLocaleString()}</p>
                        <p className="text-xs text-green-600 mt-2 capitalize">{results.method.replace('_', ' ')} Method</p>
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

export default GoodwillValuation;