import React, { useState } from 'react';
import { AlertTriangle, BookOpen } from 'lucide-react';

interface PartnershipInsolvencyProps {
  onProgressUpdate: (moduleId: string, score: number) => void;
}

const PartnershipInsolvency: React.FC<PartnershipInsolvencyProps> = ({ onProgressUpdate }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <AlertTriangle className="w-8 h-8 text-orange-600 mr-3" />
            Insolvency of Partner
          </h3>
          
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6">
            <h4 className="font-semibold text-orange-800 mb-4">Garner vs Murray Rule</h4>
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-700 mb-4">
                When a partner is unable to contribute their share of loss, the deficiency is borne by 
                other partners in the ratio of their last agreed capitals, not in their profit-sharing ratio.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-sm text-yellow-800 font-medium">
                  <strong>Key Point:</strong> The loss is distributed among solvent partners based on their capital contributions, 
                  ensuring that partners with higher stakes bear proportionally higher losses.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <h4 className="text-lg font-semibold text-gray-800">Treatment Process</h4>
            {[
              'Identify the insolvent partner and their deficiency amount',
              'Calculate the capital ratio of solvent partners',
              'Distribute the deficiency among solvent partners in capital ratio',
              'Adjust the capital accounts accordingly',
              'Complete the dissolution process'
            ].map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <span className="text-gray-700">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnershipInsolvency;