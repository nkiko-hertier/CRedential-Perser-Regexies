
import React, { useState, useMemo } from 'react';
import { FormatAnalysis, ExtractedCredentials } from '../types';
import { WandIcon, CheckCircleIcon, XCircleIcon, ClipboardIcon } from './IconComponents';

interface SmartParserProps {
  formats: FormatAnalysis[];
}

const SmartParser: React.FC<SmartParserProps> = ({ formats }) => {
  const [inputText, setInputText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // This hook will now return a single format match which contains an array of credentials
  const parseResult = useMemo(() => {
    if (!inputText.trim()) {
      return null;
    }

    for (const format of formats) {
      // Use 'g' flag for global search, 's' for dotall, 'm' for multiline, 'i' for case-insensitive
      try {
        const regex = new RegExp(format.regex, 'gmsi');
        const matches = [...inputText.matchAll(regex)]; // Use matchAll to find all occurrences

        if (matches.length > 0) {
          const credentials = matches
            .map(match => {
              if (match.groups) {
                // Filter out entries with undefined values from groups
                return Object.fromEntries(
                  Object.entries(match.groups).filter(([, value]) => value !== undefined)
                );
              }
              return null;
            })
            .filter((cred): cred is ExtractedCredentials => cred !== null);
          
          if (credentials.length > 0) {
            return {
              formatName: format.name,
              credentials, // This is now an array of ExtractedCredentials
              count: credentials.length,
            };
          }
        }
      } catch (e) {
        console.error(`Invalid regex for ${format.name}:`, e);
        continue; // Skip to the next format if regex is invalid
      }
    }

    return {
      formatName: 'No matching format found',
      credentials: [],
      count: 0,
    };
  }, [inputText, formats]);
  
  const handleCopy = () => {
      if (!parseResult || !parseResult.credentials || parseResult.credentials.length === 0) return;
      const jsonString = JSON.stringify(parseResult.credentials, null, 2);
      navigator.clipboard.writeText(jsonString).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
      });
  };

  return (
    <section className="bg-gray-800 p-8 rounded-xl border border-gray-700">
      <div className="flex items-center mb-4">
        <WandIcon className="w-8 h-8 text-cyan-400 mr-3" />
        <div>
          <h2 className="text-2xl font-bold text-white">Smart Parser</h2>
          <p className="text-gray-400">Paste any credential log below to see it parsed in real-time. Supports multiple entries.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div>
          <label htmlFor="parser-input" className="block text-sm font-medium text-gray-300 mb-2">
            Log Input
          </label>
          <textarea
            id="parser-input"
            rows={12}
            className="w-full bg-gray-900 border border-gray-600 rounded-md p-4 text-gray-200 font-mono text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200"
            placeholder="Paste log content here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </div>
        <div className="relative">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Parsed Output
          </label>
          <div className="h-[284px] bg-gray-900 border border-gray-600 rounded-md p-4 flex flex-col">
            {parseResult ? (
              <>
                <div className="flex items-center justify-between text-sm mb-4">
                   <div className="flex items-center min-w-0">
                      {parseResult.count > 0 ? (
                        <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                      ) : (
                        <XCircleIcon className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                      )}
                      <span className="text-gray-400 mr-1">Format:</span>
                      <span className="font-semibold text-white truncate" title={parseResult.formatName}>
                        {parseResult.formatName}
                      </span>
                   </div>
                   {parseResult.count > 0 && (
                        <span className="text-xs font-medium text-gray-300 bg-gray-700 px-2 py-1 rounded-full">
                           {parseResult.count} {parseResult.count > 1 ? 'entries' : 'entry'} found
                        </span>
                   )}
                </div>
                {parseResult.credentials && parseResult.credentials.length > 0 ? (
                  <div className="flex-grow overflow-auto">
                    <pre className="text-sm text-gray-300"><code>{JSON.stringify(parseResult.credentials, null, 2)}</code></pre>
                  </div>
                ) : (
                  <div className="flex-grow flex items-center justify-center text-gray-500">
                    <p>No valid credential entries found.</p>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-grow flex items-center justify-center text-gray-500">
                <p>Waiting for input...</p>
              </div>
            )}
          </div>
            {parseResult && parseResult.credentials && parseResult.credentials.length > 0 && (
                <button
                    onClick={handleCopy}
                    className="absolute top-10 right-2 p-2 rounded-md bg-gray-700 hover:bg-gray-600 text-gray-300 transition"
                    title="Copy JSON"
                >
                    {copied ? <CheckCircleIcon className="w-5 h-5 text-green-500" /> : <ClipboardIcon className="w-5 h-5" />}
                </button>
            )}
        </div>
      </div>
    </section>
  );
};

export default SmartParser;