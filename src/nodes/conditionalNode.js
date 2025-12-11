// conditionalNode.js
// A node that routes data based on a condition (if/else logic)

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const ConditionalNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'isEmpty');

  return (
    <NodeWrapper
      title="Conditional"
      icon="🔀"
      inputs={[{ id: `${id}-input` }]}
      outputs={[
        { id: `${id}-true` },
        { id: `${id}-false` }
      ]}
    >
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Condition:
        </label>
        <select 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px',
            backgroundColor: '#fff'
          }}
        >
          <option value="isEmpty">Is Empty</option>
          <option value="isNotEmpty">Is Not Empty</option>
          <option value="isNumber">Is Number</option>
          <option value="isText">Is Text</option>
        </select>
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '10px' }}>
        <div style={{ marginBottom: '3px' }}>✓ True output (top)</div>
        <div>✗ False output (bottom)</div>
      </div>
    </NodeWrapper>
  );
};
