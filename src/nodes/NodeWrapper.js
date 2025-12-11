// NodeWrapper.js
// A reusable wrapper component for all node types in the flow
// Handles consistent styling, headers, and dynamic input/output connections

import { Handle, Position } from 'reactflow';

const NodeWrapper = ({ 
  title, 
  icon, 
  inputs = [], 
  outputs = [], 
  children,
  className = '',
  style = {}
}) => {
  return (
    <div 
      className={`
        bg-white rounded-lg shadow-lg border-2 border-slate-200
        p-4 min-w-[220px] min-h-[100px]
        hover:shadow-xl transition-shadow duration-200
        ${className}
      `}
      style={style}
    >
      {/* Header with title and optional icon */}
      <div className="flex items-center gap-2 mb-3 font-semibold text-slate-800">
        {icon && <span className="text-xl">{icon}</span>}
        <span className="text-sm">{title}</span>
      </div>

      {/* Dynamic input handles on the left side */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={input.id}
          className="w-3 h-3 !bg-primary-500 !border-2 !border-white hover:!bg-primary-600 transition-colors"
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`
          }}
        />
      ))}

      {/* Main content area - flexible via children prop */}
      <div className="mt-2">
        {children}
      </div>

      {/* Dynamic output handles on the right side */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={output.id}
          className="w-3 h-3 !bg-primary-500 !border-2 !border-white hover:!bg-primary-600 transition-colors"
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`
          }}
        />
      ))}
    </div>
  );
};

export default NodeWrapper;
