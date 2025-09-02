import React, { useState } from 'react';
import { Share, Calculator, BookOpen, CheckCircle } from 'lucide-react';

interface SharesIssueProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const SharesIssue: React.FC<SharesIssueProps> = ({ onProgressUpdate }) => {
  const [activeTab, setActiveTab] = useState('concept');
  const [formData, setFormData] = useState({
    shareValue: '',
    sharesIssued: '',
    issuePrice: '',
    applicationMoney: '',
    allotmentMoney: '',
    callMoney: ''
  });
  const [results, setResults] = useState<any>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateShareIssue = () => {
    const faceValue = parseFloat(formData.shareValue) || 0;
    const numShares = parseFloat(formData.sharesIssued) || 0;
    const issuePrice = parseFloat(formData.issuePrice) || 0;
    const application = parseFloat(formData.applicationMoney) || 0;
    const allotment = parseFloat(formData.allotmentMoney) || 0;
    const call = parseFloat(formData.callMoney) || 0;

    const totalValue = faceValue * numShares;
    const totalReceived = issuePrice * numShares;
    const premium = issuePrice > faceValue ? (issuePrice - faceValue) * numShares : 0;
    const discount = issuePrice < faceValue ? (faceValue - issuePrice) * numShares : 0;

    setResults({
      totalValue,
      totalReceived,
      premium,
      discount,
      applicationAmount: application * numShares,
      allotmentAmount: allotment * numShares,
      callAmount: call * numShares
    });

    onProgressUpdate('shares-issue', 92);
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
                <Share className="w-8 h-8 text-blue-600 mr-3" />
                Issue of Shares
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Issue at Par</h4>
                  <p className="text-sm text-green-700">Shares issued at face value</p>
                  <p className="text-xs text-green-600 mt-2">Issue Price = Face Value</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Issue at Premium</h4>
                  <p className="text-sm text-blue-700">Shares issued above face value</p>
                  <p className="text-xs text-blue-600 mt-2">Issue Price {'>'} Face Value</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-2">Issue at Discount</h4>
                  <p className="text-sm text-red-700">Shares issued below face value</p>
                  <p className="text-xs text-red-600 mt-2">Issue Price {'<'} Face Value</p>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                <h4 className="font-semibold text-yellow-800 mb-3">Journal Entries</h4>
                <div className="space-y-3 font-mono text-sm">
                  <div className="bg-white p-3 rounded">
                    <div className="font-semibold mb-2 text-gray-800">For Application Money:</div>
                    <div>Bank A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                    <div className="ml-8">To Share Application A/c</div>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <div className="font-semibold mb-2 text-gray-800">For Allotment:</div>
                    <div>Share Allotment A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                    <div className="ml-8">To Share Capital A/c</div>
                    <div className="ml-8">To Securities Premium A/c (if premium)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Share Issue Calculator</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Face Value per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.shareValue}
                        onChange={(e) => handleInputChange('shareValue', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter face value"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Number of Shares</label>
                      <input
                        type="number"
                        value={formData.sharesIssued}
                        onChange={(e) => handleInputChange('sharesIssued', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter number of shares"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Issue Price per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.issuePrice}
                        onChange={(e) => handleInputChange('issuePrice', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter issue price"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Application Money per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.applicationMoney}
                        onChange={(e) => handleInputChange('applicationMoney', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter application money"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Allotment Money per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.allotmentMoney}
                        onChange={(e) => handleInputChange('allotmentMoney', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter allotment money"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Call Money per Share (₹)</label>
                      <input
                        type="number"
                        value={formData.callMoney}
                        onChange={(e) => handleInputChange('callMoney', e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter call money"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={calculateShareIssue}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all mt-6"
                >
                  Calculate Share Issue
                </button>
              </div>

              {results && (
                <div className="bg-white border border-green-200 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-bold text-gray-800">Issue Analysis</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-800 mb-3">Share Capital Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Total Face Value:</span>
                          <span className="font-medium">₹{results.totalValue.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Amount Received:</span>
                          <span className="font-medium">₹{results.totalReceived.toLocaleString()}</span>
                        </div>
                        {results.premium > 0 && (
                          <div className="flex justify-between">
                            <span>Securities Premium:</span>
                            <span className="font-medium text-green-600">₹{results.premium.toLocaleString()}</span>
                          </div>
                        )}
                        {results.discount > 0 && (
                          <div className="flex justify-between">
                            <span>Discount on Issue:</span>
                            <span className="font-medium text-red-600">₹{results.discount.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                      <h4 className="font-semibold text-green-800 mb-3">Payment Schedule</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Application Money:</span>
                          <span className="font-medium">₹{results.applicationAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Allotment Money:</span>
                          <span className="font-medium">₹{results.allotmentAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Call Money:</span>
                          <span className="font-medium">₹{results.callAmount.toLocaleString()}</span>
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

export default SharesIssue;