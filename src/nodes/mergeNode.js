// mergeNode.js
// A node that merges multiple inputs into one output

import { useState } from 'react';
import NodeWrapper from './NodeWrapper';

export const MergeNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ' ');

  return (
    <NodeWrapper
      title="Merge"
      icon="🔗"
      inputs={[
        { id: `${id}-input1` },
        { id: `${id}-input2` },
        { id: `${id}-input3` }
      ]}
      outputs={[{ id: `${id}-output` }]}
    >
      <div>
        <label style={{ display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: '500' }}>
          Separator:
        </label>
        <input 
          type="text" 
          value={separator} 
          onChange={(e) => setSeparator(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '6px 8px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '13px'
          }}
          placeholder="..."
        />
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '10px', fontStyle: 'italic' }}>
        Combines 3 inputs
      </div>
    </NodeWrapper>
  );
};
