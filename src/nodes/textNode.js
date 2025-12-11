// textNode.js

import { useState, useEffect, useRef } from 'react';
import NodeWrapper from './NodeWrapper';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [textDimensions, setTextDimensions] = useState({ width: 200, height: 80 });
  const textareaRef = useRef(null);

  // Extract variables from text using regex
  const extractVariables = (text) => {
    const regex = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;
    const variables = new Set();
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      variables.add(match[1]); // Extract variable name
    }
    
    return Array.from(variables);
  };

  // Get dynamic input handles based on detected variables
  const variables = extractVariables(currText);
  const dynamicInputs = variables.map(varName => ({
    id: `${id}-${varName}`
  }));

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      
      // Reset height to get accurate scrollHeight
      textarea.style.height = 'auto';
      const newHeight = Math.max(80, Math.min(textarea.scrollHeight, 300));
      
      // Calculate width based on longest line
      const lines = currText.split('\n');
      const longestLine = lines.reduce((max, line) => 
        line.length > max.length ? line : max, ''
      );
      
      // Rough estimate: 8px per character + padding
      const estimatedWidth = Math.max(200, Math.min(longestLine.length * 8 + 40, 400));
      
      setTextDimensions({
        width: estimatedWidth,
        height: newHeight
      });
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <NodeWrapper
      title="Text"
      inputs={dynamicInputs}
      outputs={[{ id: `${id}-output` }]}
      className="transition-all duration-200"
      style={{ width: `${textDimensions.width}px` }}
    >
      <div>
        <label className="block text-xs font-medium text-slate-700 mb-1">
          Text:
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     transition-all duration-150 resize-none font-mono"
          style={{ height: `${textDimensions.height}px` }}
        />
      </div>
      
      {/* Hint for variable usage */}
      {variables.length > 0 && (
        <div className="mt-2 text-xs text-slate-500 bg-slate-50 rounded p-2">
          <span className="font-medium">Variables detected:</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {variables.map(varName => (
              <span 
                key={varName} 
                className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded-full text-xs"
              >
                {varName}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {variables.length === 0 && (
        <div className="mt-2 text-xs text-slate-400 italic">
          Use {"{{variableName}}"} to create dynamic inputs
        </div>
      )}
    </NodeWrapper>
  );
}
