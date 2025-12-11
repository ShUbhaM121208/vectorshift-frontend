// transformNode.js
// A node that transforms data (uppercase, lowercase, etc.)

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const TransformNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'uppercase');

  return (
    <NodeWrapper
      title="Transform"
      icon="🔄"
      inputs={[{ id: `${id}-input` }]}
      outputs={[{ id: `${id}-output` }]}
    >
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Operation:
        </label>
        <select 
          value={operation} 
          onChange={(e) => setOperation(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="uppercase">UPPERCASE</option>
          <option value="lowercase">lowercase</option>
          <option value="capitalize">Capitalize</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim Whitespace</option>
        </select>
      </div>
    </NodeWrapper>
  );
};
