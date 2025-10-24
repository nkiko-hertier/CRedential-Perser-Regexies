
import React, { useMemo } from 'react';
import { FormatAnalysis, ExtractedCredentials } from '../types';
import { CheckCircleIcon, XCircleIcon, BeakerIcon } from './IconComponents';

interface AnalysisCardProps {
  analysis: FormatAnalysis;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ analysis }) => {
  const testResult: { success: boolean; data: ExtractedCredentials | null } = useMemo(() => {
    try {
      const regex = new RegExp(analysis.regex, 'msi');
      const match = regex.exec(analysis.sample);
      if (match && match.groups) {
        return { success: true, data: match.groups as ExtractedCredentials };
      }
    } catch (e) {
      console.error("Regex error:", e);
    }
    return { success: false, data: null };
  }, [analysis.regex, analysis.sample]);

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden flex flex-col">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white pr-4">{analysis.name}</h3>
          {analysis.isHandled ? (
            <span className="flex-shrink-0 bg-green-500/10 text-green-400 text-xs font-semibold px-3 py-1 rounded-full flex items-center">
              <CheckCircleIcon className="w-4 h-4 mr-1.5" /> Handled
            </span>
          ) : (
            <span className="flex-shrink-0 bg-red-500/10 text-red-400 text-xs font-semibold px-3 py-1 rounded-full flex items-center">
              <XCircleIcon className="w-4 h-4 mr-1.5" /> Not Handled
            </span>
          )}
        </div>
        
        <p className="text-sm text-gray-400 mb-4">{analysis.analysis}</p>

        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Sample Data</h4>
          <pre className="bg-gray-900 p-3 rounded-md text-xs text-gray-300 font-mono max-h-32 overflow-auto">
            <code>{analysis.sample}</code>
          </pre>
        </div>

        <div className="mt-4">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Suggested Regex</h4>
          <pre className="bg-gray-900 p-3 rounded-md text-xs text-cyan-400 font-mono break-all">
            <code>{analysis.regex}</code>
          </pre>
        </div>
      </div>
      
      <div className="bg-gray-800 border-t border-gray-700 p-6 mt-auto">
        <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
            <BeakerIcon className="w-5 h-5 mr-2 text-amber-400"/>
            Regex Test Result
        </h4>
        {testResult.success && testResult.data ? (
          <div className="grid grid-cols-1 gap-2 text-xs">
             {Object.entries(testResult.data).filter(([, val]) => val !== undefined).map(([key, value]) => (
                 <div key={key} className="flex items-center bg-gray-700/50 p-2 rounded-md">
                     <span className="font-semibold text-gray-400 w-24 flex-shrink-0">{key}:</span>
                     <span className="font-mono text-gray-200 truncate">{value || <span className="text-gray-500 italic">empty</span>}</span>
                 </div>
             ))}
          </div>
        ) : (
          <div className="text-center text-xs text-red-400 bg-red-900/50 p-3 rounded-md">
            Regex failed to match sample data.
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysisCard;
