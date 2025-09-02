import React, { useState } from 'react';
import { FileText, BookOpen } from 'lucide-react';

interface DebentureMgmtProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const DebentureMgmt: React.FC<DebentureMgmtProps> = ({ onProgressUpdate }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FileText className="w-8 h-8 text-purple-600 mr-3" />
            Debenture Management
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
              <h4 className="font-semibold text-purple-800 mb-4">Issue of Debentures</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">At Par</h5>
                  <p className="text-xs text-gray-600">Issue price equals nominal value</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">At Premium</h5>
                  <p className="text-xs text-gray-600">Issue price {'>'} nominal value</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">At Discount</h5>
                  <p className="text-xs text-gray-600">Issue price {'<'} nominal value</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
              <h4 className="font-semibold text-blue-800 mb-4">Redemption Methods</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">Lump Sum Payment</h5>
                  <p className="text-xs text-gray-600">Pay all debentures at maturity</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">Annual Drawings</h5>
                  <p className="text-xs text-gray-600">Redeem fixed amount annually</p>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <h5 className="font-medium text-gray-800 mb-1">Sinking Fund Method</h5>
                  <p className="text-xs text-gray-600">Create fund for redemption</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
            <h4 className="font-semibold text-yellow-800 mb-3">Key Journal Entries</h4>
            <div className="space-y-3 font-mono text-sm">
              <div className="bg-white p-3 rounded">
                <div className="font-semibold mb-2">Issue of Debentures:</div>
                <div>Bank A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                <div className="ml-8">To Debentures A/c</div>
              </div>
              <div className="bg-white p-3 rounded">
                <div className="font-semibold mb-2">Redemption of Debentures:</div>
                <div>Debentures A/c &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Dr.</div>
                <div className="ml-8">To Bank A/c</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DebentureMgmt;