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
  style = {}
}) => {
  return (
    <div 
      style={{
        border: '2px solid #333',
        borderRadius: '8px',
        padding: '16px',
        backgroundColor: '#fff',
        minWidth: '220px',
        minHeight: '100px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        fontSize: '14px',
        ...style // Allow custom styles to override defaults
      }}
    >
      {/* Header with title and optional icon */}
      <div style={{ 
        marginBottom: '12px', 
        fontWeight: 'bold',
        fontSize: '15px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#1a1a1a'
      }}>
        {icon && <span style={{ fontSize: '18px' }}>{icon}</span>}
        <span>{title}</span>
      </div>

      {/* Dynamic input handles on the left side */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: '#555',
            width: '12px',
            height: '12px',
            border: '2px solid #fff'
          }}
        />
      ))}

      {/* Main content area - flexible via children prop */}
      <div style={{ marginTop: '8px' }}>
        {children}
      </div>

      {/* Dynamic output handles on the right side */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: '#555',
            width: '12px',
            height: '12px',
            border: '2px solid #fff'
          }}
        />
      ))}
    </div>
  );
};

export default NodeWrapper;
