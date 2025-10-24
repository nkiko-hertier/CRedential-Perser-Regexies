
import React from 'react';
import { CodeIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <CodeIcon className="w-8 h-8 text-cyan-400 mr-3" />
        <h1 className="text-2xl font-bold text-white">Credential Parser Analyzer</h1>
      </div>
    </header>
  );
};

export default Header;
